import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    suggestions: [
      'Train with Maya for padel on Wednesday evenings.',
      'Join Friday football for social cardio and accountability.',
      'Best training window this week: 6:30-8:00 AM.'
    ]
  });
}
