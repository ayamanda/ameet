import { NextResponse } from 'next/server';
import { StreamClient } from '@stream-io/node-sdk';

import {
  buildCorsHeaders,
  getAllowedOrigins,
  getApiKeys,
  isAllowedOrigin,
} from '@/lib/api-auth';

const STREAM_API_KEY = process.env.NEXT_PUBLIC_STREAM_API_KEY;
const STREAM_API_SECRET = process.env.STREAM_SECRET_KEY;
const IS_DEVELOPMENT = process.env.NODE_ENV === 'development';
const MAX_REQUESTS_PER_MINUTE = 10;
const NAME_REGEX = /^[a-zA-Z0-9 ._'-]{2,50}$/;

const requestCounts = new Map<string, { count: number; timestamp: number }>();

const isRateLimited = (identifier: string) => {
  const now = Date.now();
  const windowMs = 60_000;
  const current = requestCounts.get(identifier);

  if (!current || now - current.timestamp > windowMs) {
    requestCounts.set(identifier, { count: 1, timestamp: now });
    return false;
  }

  if (current.count >= MAX_REQUESTS_PER_MINUTE) {
    return true;
  }

  current.count += 1;
  return false;
};

const normalizeBaseUrl = (value?: string) => {
  const url = value?.trim() || 'http://localhost:3000';
  return url.endsWith('/') ? url.slice(0, -1) : url;
};

const sanitizeName = (input: unknown) => {
  if (typeof input !== 'string') return null;

  const name = input.trim();

  if (!NAME_REGEX.test(name)) {
    return null;
  }

  return name;
};

const toUserIdPart = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const apiKey = request.headers.get('x-api-key');
  const allowedOrigins = getAllowedOrigins();
  const apiKeys = getApiKeys();

  if (!STREAM_API_KEY || !STREAM_API_SECRET) {
    return NextResponse.json(
      { error: 'Stream API configuration missing' },
      { status: 500 },
    );
  }

  if (!apiKeys.length) {
    return NextResponse.json(
      { error: 'API key configuration missing' },
      { status: 500 },
    );
  }

  if (!apiKey || !apiKeys.includes(apiKey)) {
    return NextResponse.json(
      { error: 'Invalid or missing API key' },
      { status: 401, headers: buildCorsHeaders(origin || undefined) },
    );
  }

  if (!isAllowedOrigin(origin, allowedOrigins)) {
    return NextResponse.json(
      { error: 'Unauthorized origin' },
      { status: 403, headers: buildCorsHeaders(origin || undefined) },
    );
  }

  if (!IS_DEVELOPMENT && origin && !allowedOrigins.length) {
    return NextResponse.json(
      { error: 'ALLOWED_ORIGINS is required in production' },
      { status: 500 },
    );
  }

  const ip = request.headers.get('x-forwarded-for') || 'unknown';
  const rateLimitKey = `${apiKey}:${ip}`;

  if (isRateLimited(rateLimitKey)) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429, headers: buildCorsHeaders(origin || undefined) },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400, headers: buildCorsHeaders(origin || undefined) },
    );
  }

  const hostName = sanitizeName((body as { hostName?: unknown }).hostName);
  const guestName = sanitizeName((body as { guestName?: unknown }).guestName);

  if (!hostName || !guestName) {
    return NextResponse.json(
      {
        error:
          'hostName and guestName are required and must be 2-50 chars (letters, numbers, space, . _ \" -).',
      },
      { status: 400, headers: buildCorsHeaders(origin || undefined) },
    );
  }

  try {
    const meetingId = crypto.randomUUID();
    const uniqueSuffix = meetingId.slice(0, 8);

    const hostId = `host-${toUserIdPart(hostName)}-${uniqueSuffix}`;
    const guestId = `guest-${toUserIdPart(guestName)}-${uniqueSuffix}`;

    const streamClient = new StreamClient(STREAM_API_KEY, STREAM_API_SECRET);

    await streamClient.upsertUsers([
      {
        id: hostId,
        name: hostName,
        role: 'user',
        custom: { type: 'host' },
      },
      {
        id: guestId,
        name: guestName,
        role: 'user',
        custom: { type: 'guest' },
      },
    ]);

    const expirationTime = Math.floor(Date.now() / 1000) + 3600;
    const issuedAt = Math.floor(Date.now() / 1000) - 60;

    const hostToken = streamClient.createToken(hostId, expirationTime, issuedAt);
    const guestToken = streamClient.createToken(guestId, expirationTime, issuedAt);

    const call = streamClient.video.call('default', meetingId);

    await call.getOrCreate({
      data: {
        created_by_id: hostId,
        members: [{ user_id: hostId }, { user_id: guestId }],
        custom: {
          hostName,
          guestName,
          type: 'one-to-one',
          createdAt: new Date().toISOString(),
          isFromApi: true,
        },
      },
    });

    const baseUrl = normalizeBaseUrl(process.env.NEXT_PUBLIC_BASE_URL || origin || undefined);
    const meetingUrl = `${baseUrl}/meeting/${meetingId}`;

    return NextResponse.json(
      {
        meetingId,
        meetingUrl,
        participants: {
          host: { id: hostId, name: hostName, token: hostToken },
          guest: { id: guestId, name: guestName, token: guestToken },
        },
      },
      {
        status: 200,
        headers: buildCorsHeaders(origin || undefined),
      },
    );
  } catch (error) {
    console.error('Error creating meeting:', error);

    return NextResponse.json(
      {
        error: IS_DEVELOPMENT && error instanceof Error
          ? error.message
          : 'Failed to create meeting. Please try again later.',
      },
      {
        status: 500,
        headers: buildCorsHeaders(origin || undefined),
      },
    );
  }
}

export async function OPTIONS(request: Request) {
  const origin = request.headers.get('origin');
  const allowedOrigins = getAllowedOrigins();

  if (!isAllowedOrigin(origin, allowedOrigins)) {
    return NextResponse.json(
      { error: 'Unauthorized origin' },
      { status: 403, headers: buildCorsHeaders(origin || undefined) },
    );
  }

  return new NextResponse(null, {
    status: 204,
    headers: buildCorsHeaders(origin || undefined),
  });
}
