import { NextRequest, NextResponse } from 'next/server';
import { getRandomPrompt } from '../../../lib/prompts';
import { FrameRequest } from '../../../lib/types';

export async function GET() {
  return new NextResponse(
    `<!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>PromptSpark</title>
        <meta property="fc:frame" content="vNext">
        <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/og">
        <meta property="fc:frame:button:1" content="Get a Spark! ⚡">
        <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/prompt">
      </head>
      <body>
        <h1>PromptSpark</h1>
        <p>Ignite your creativity with instant, actionable prompts</p>
      </body>
    </html>`,
    {
      headers: {
        'Content-Type': 'text/html',
      },
    }
  );
}

export async function POST(req: NextRequest) {
  try {
    const body: FrameRequest = await req.json();
    const prompt = getRandomPrompt();
    
    // Generate the image URL with the prompt data
    const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/og?id=${prompt.id}`;
    
    return new NextResponse(
      `<!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>PromptSpark - ${prompt.category}</title>
          <meta property="fc:frame" content="vNext">
          <meta property="fc:frame:image" content="${imageUrl}">
          <meta property="fc:frame:button:1" content="New Spark ⚡">
          <meta property="fc:frame:button:2" content="Share 🔗">
          <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/prompt">
        </head>
        <body>
          <h1>PromptSpark - ${prompt.category}</h1>
          <p>${prompt.text}</p>
          <p><strong>Tip:</strong> ${prompt.tip}</p>
        </body>
      </html>`,
      {
        headers: {
          'Content-Type': 'text/html',
        },
      }
    );
  } catch (error) {
    console.error('Error generating prompt:', error);
    
    return new NextResponse(
      `<!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>PromptSpark - Error</title>
          <meta property="fc:frame" content="vNext">
          <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/og?error=true">
          <meta property="fc:frame:button:1" content="Try Again ⚡">
          <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/prompt">
        </head>
        <body>
          <h1>PromptSpark - Error</h1>
          <p>Something went wrong. Please try again!</p>
        </body>
      </html>`,
      {
        headers: {
          'Content-Type': 'text/html',
        },
      }
    );
  }
}
