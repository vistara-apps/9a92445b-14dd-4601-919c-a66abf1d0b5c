import { NextRequest, NextResponse } from 'next/server';
import { prompts } from '../../../lib/prompts';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const promptId = searchParams.get('id');
    const isError = searchParams.get('error') === 'true';
    
    if (isError) {
      // Return error image
      return new NextResponse(
        generateSVG({
          title: 'Oops! Something went wrong',
          subtitle: 'Click "Try Again" to get a new spark',
          category: 'error',
          tip: 'Sometimes the best ideas come after a little hiccup! ⚡',
          icon: '⚠️'
        }),
        {
          headers: {
            'Content-Type': 'image/svg+xml',
            'Cache-Control': 'no-cache',
          },
        }
      );
    }
    
    if (!promptId) {
      // Return welcome image
      return new NextResponse(
        generateSVG({
          title: 'PromptSpark',
          subtitle: 'Ignite your creativity with instant, actionable prompts',
          category: 'welcome',
          tip: 'Get randomized prompts for design, writing, and coding',
          icon: '⚡'
        }),
        {
          headers: {
            'Content-Type': 'image/svg+xml',
            'Cache-Control': 'public, max-age=3600',
          },
        }
      );
    }
    
    const prompt = prompts.find(p => p.id === promptId);
    if (!prompt) {
      throw new Error('Prompt not found');
    }
    
    const getCategoryIcon = (category: string) => {
      switch (category) {
        case 'design': return '🎨';
        case 'writing': return '✍️';
        case 'code': return '💻';
        default: return '⚡';
      }
    };
    
    return new NextResponse(
      generateSVG({
        title: prompt.text,
        subtitle: prompt.tip,
        category: prompt.category,
        tip: prompt.challenge_details || '',
        icon: getCategoryIcon(prompt.category)
      }),
      {
        headers: {
          'Content-Type': 'image/svg+xml',
          'Cache-Control': 'public, max-age=3600',
        },
      }
    );
  } catch (error) {
    console.error('Error generating OG image:', error);
    
    return new NextResponse(
      generateSVG({
        title: 'PromptSpark',
        subtitle: 'Something went wrong, but creativity never stops!',
        category: 'error',
        tip: 'Click to try again ⚡',
        icon: '⚠️'
      }),
      {
        headers: {
          'Content-Type': 'image/svg+xml',
          'Cache-Control': 'no-cache',
        },
      }
    );
  }
}

function generateSVG({ title, subtitle, category, tip, icon }: {
  title: string;
  subtitle: string;
  category: string;
  tip: string;
  icon: string;
}) {
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'design': return '#ec4899';
      case 'writing': return '#059669';
      case 'code': return '#2563eb';
      case 'error': return '#dc2626';
      default: return '#0891b2';
    }
  };
  
  const categoryColor = getCategoryColor(category);
  
  // Truncate text to fit in frame
  const truncateText = (text: string, maxLength: number) => {
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };
  
  const truncatedTitle = truncateText(title, 120);
  const truncatedSubtitle = truncateText(subtitle, 150);
  const truncatedTip = truncateText(tip, 100);
  
  return `
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#f8fafc;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#e2e8f0;stop-opacity:1" />
        </linearGradient>
      </defs>
      
      <!-- Background -->
      <rect width="1200" height="630" fill="url(#bg)"/>
      
      <!-- Main container -->
      <rect x="60" y="60" width="1080" height="510" rx="24" fill="white" stroke="#e2e8f0" stroke-width="2"/>
      
      <!-- Header -->
      <rect x="60" y="60" width="1080" height="80" rx="24" fill="${categoryColor}" fill-opacity="0.1"/>
      
      <!-- Icon and category -->
      <text x="100" y="115" font-family="system-ui, -apple-system, sans-serif" font-size="32" fill="${categoryColor}">${icon}</text>
      <text x="150" y="115" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="600" fill="${categoryColor}" text-transform="uppercase">${category}</text>
      
      <!-- Title -->
      <foreignObject x="100" y="170" width="1000" height="200">
        <div xmlns="http://www.w3.org/1999/xhtml" style="font-family: system-ui, -apple-system, sans-serif; font-size: 28px; font-weight: 700; line-height: 1.4; color: #1e293b; word-wrap: break-word;">
          ${truncatedTitle}
        </div>
      </foreignObject>
      
      <!-- Tip section -->
      <rect x="100" y="380" width="1000" height="120" rx="12" fill="#0891b2" fill-opacity="0.1" stroke="#0891b2" stroke-width="2" stroke-opacity="0.2"/>
      
      <!-- Tip icon and label -->
      <text x="120" y="415" font-family="system-ui, -apple-system, sans-serif" font-size="20" fill="#0891b2">💡</text>
      <text x="155" y="415" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="600" fill="#0891b2">TIP:</text>
      
      <!-- Tip content -->
      <foreignObject x="120" y="425" width="960" height="60">
        <div xmlns="http://www.w3.org/1999/xhtml" style="font-family: system-ui, -apple-system, sans-serif; font-size: 16px; line-height: 1.4; color: #1e293b; word-wrap: break-word;">
          ${truncatedSubtitle}
        </div>
      </foreignObject>
      
      ${tip ? `
      <!-- Challenge section -->
      <foreignObject x="120" y="465" width="960" height="30">
        <div xmlns="http://www.w3.org/1999/xhtml" style="font-family: system-ui, -apple-system, sans-serif; font-size: 14px; line-height: 1.3; color: #64748b; word-wrap: break-word;">
          🎯 ${truncatedTip}
        </div>
      </foreignObject>
      ` : ''}
      
      <!-- Footer -->
      <text x="600" y="550" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#64748b" text-anchor="middle">PromptSpark - Ignite Your Creativity</text>
    </svg>
  `;
}
