import { ringkas } from '../llms';

export const dynamic = 'force-static';

export function GET() {
  return new Response(ringkas(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
