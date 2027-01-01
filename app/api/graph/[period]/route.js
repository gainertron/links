const API_ORIGIN = 'https://weight.gainertron.com';
const SUPPORTED_PERIODS = new Set(['months', 'weeks', 'days']);

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

export async function GET(request, { params }) {
  const { period } = await params;
  const searchParams = new URL(request.url).searchParams;
  const start = searchParams.get('start');
  const end = searchParams.get('end');
  const token = process.env.WEIGHT_API_TOKEN;

  if (!SUPPORTED_PERIODS.has(period)) {
    return Response.json({ error: 'Unsupported graph period.' }, { status: 400 });
  }

  if ((start === null) !== (end === null) || (start !== null && (!isValidDate(start) || !isValidDate(end) || start > end))) {
    return Response.json({ error: 'Invalid date range.' }, { status: 400 });
  }

  if (!token) {
    return Response.json({ error: 'Weight API token is not configured.' }, { status: 503 });
  }

  const upstreamUrl = new URL(`/graph/${period}`, API_ORIGIN);
  if (start !== null && end !== null) {
    upstreamUrl.searchParams.set('start', start);
    upstreamUrl.searchParams.set('end', end);
  }

  try {
    const upstreamResponse = await fetch(upstreamUrl, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
      cache: 'no-store',
    });

    if (!upstreamResponse.ok) {
      return Response.json(
        { error: 'Weight API request failed.' },
        { status: upstreamResponse.status },
      );
    }

    const data = await upstreamResponse.json();
    if (!Array.isArray(data)) {
      return Response.json({ error: 'Weight API returned an invalid response.' }, { status: 502 });
    }

    return Response.json(data, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch {
    return Response.json({ error: 'Weight API is unavailable.' }, { status: 502 });
  }
}
