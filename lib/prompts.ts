import { Prompt } from './types';

export const prompts: Prompt[] = [
  // Design Prompts
  {
    id: 'design-1',
    text: 'Design a mobile app interface for tracking daily water intake with gamification elements.',
    category: 'design',
    tip: 'Use the 60-30-10 color rule: 60% dominant color, 30% secondary, 10% accent for visual hierarchy.',
    challenge_details: 'Complete this in 15 minutes using only basic shapes and 3 colors.'
  },
  {
    id: 'design-2',
    text: 'Create a logo for a sustainable coffee brand that appeals to Gen Z.',
    category: 'design',
    tip: 'Try the "squint test" - if your design works when you squint, the contrast and hierarchy are solid.',
    challenge_details: 'Sketch 5 different concepts in 10 minutes, then refine your favorite.'
  },
  {
    id: 'design-3',
    text: 'Design a dashboard for a fitness app that shows progress without overwhelming the user.',
    category: 'design',
    tip: 'Use progressive disclosure - show the most important info first, then allow users to drill down.',
    challenge_details: 'Focus on just 3 key metrics and make them visually distinct.'
  },
  {
    id: 'design-4',
    text: 'Create an onboarding flow for a meditation app that reduces drop-off rates.',
    category: 'design',
    tip: 'Apply the "5-second rule" - users should understand your interface within 5 seconds of seeing it.',
    challenge_details: 'Limit to 3 onboarding screens maximum.'
  },
  {
    id: 'design-5',
    text: 'Design a dark mode toggle that delights users with micro-interactions.',
    category: 'design',
    tip: 'Use easing functions like "ease-out" for natural feeling animations (fast start, slow end).',
    challenge_details: 'Create the interaction in under 300ms for optimal perceived performance.'
  },

  // Writing Prompts
  {
    id: 'writing-1',
    text: 'Write a product description for a smart plant pot that makes anyone sound like a gardening expert.',
    category: 'writing',
    tip: 'Use the PAS formula: Problem, Agitation, Solution to structure compelling copy.',
    challenge_details: 'Keep it under 100 words and include exactly 3 benefits.'
  },
  {
    id: 'writing-2',
    text: 'Craft an email subject line for a SaaS tool that increases open rates by addressing a specific pain point.',
    category: 'writing',
    tip: 'A/B test subject lines with numbers vs. without - "5 ways to..." often outperforms generic versions.',
    challenge_details: 'Write 5 variations and pick the most curiosity-driven one.'
  },
  {
    id: 'writing-3',
    text: 'Write a Twitter thread explaining a complex tech concept using only everyday analogies.',
    category: 'writing',
    tip: 'Use the "inverted pyramid" - start with the conclusion, then provide supporting details.',
    challenge_details: 'Limit to 5 tweets and make each one valuable on its own.'
  },
  {
    id: 'writing-4',
    text: 'Create a landing page headline that converts visitors into trial users for a productivity app.',
    category: 'writing',
    tip: 'Test headlines with the "So what?" test - if someone can say "so what?" it needs more specificity.',
    challenge_details: 'Write 3 versions: benefit-focused, curiosity-driven, and urgency-based.'
  },
  {
    id: 'writing-5',
    text: 'Write a README file for an open-source project that encourages contributions.',
    category: 'writing',
    tip: 'Use active voice and action verbs - "Configure the settings" vs "Settings can be configured".',
    challenge_details: 'Include a "Quick Start" section that gets someone running in under 2 minutes.'
  },

  // Code Prompts
  {
    id: 'code-1',
    text: 'Build a React component that handles file uploads with drag-and-drop and progress indicators.',
    category: 'code',
    tip: 'Use the useCallback hook to prevent unnecessary re-renders when passing functions as props.',
    challenge_details: 'Add file type validation and a 5MB size limit.'
  },
  {
    id: 'code-2',
    text: 'Create a CSS animation that draws attention to a CTA button without being annoying.',
    category: 'code',
    tip: 'Use transform instead of changing width/height for better performance - it only affects compositing.',
    challenge_details: 'Make it loop 3 times then stop, using only CSS.'
  },
  {
    id: 'code-3',
    text: 'Write a JavaScript function that debounces API calls for a search input.',
    category: 'code',
    tip: 'Use AbortController to cancel previous requests when a new one starts - prevents race conditions.',
    challenge_details: 'Add a loading state and handle errors gracefully.'
  },
  {
    id: 'code-4',
    text: 'Build a responsive grid layout that works without media queries.',
    category: 'code',
    tip: 'CSS Grid\'s minmax() function is powerful: grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))',
    challenge_details: 'Make it work for both card layouts and list layouts.'
  },
  {
    id: 'code-5',
    text: 'Create a custom hook that manages localStorage with TypeScript support.',
    category: 'code',
    tip: 'Use JSON.parse/stringify with try-catch blocks - localStorage can fail in private browsing mode.',
    challenge_details: 'Add automatic serialization for objects and arrays.'
  }
];

export function getRandomPrompt(): Prompt {
  const randomIndex = Math.floor(Math.random() * prompts.length);
  return prompts[randomIndex];
}

export function getPromptsByCategory(category: Prompt['category']): Prompt[] {
  return prompts.filter(prompt => prompt.category === category);
}
