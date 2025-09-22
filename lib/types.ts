export interface Prompt {
  id: string;
  text: string;
  category: 'design' | 'writing' | 'code';
  tip: string;
  challenge_details?: string;
}

export interface UserInteraction {
  user_fid?: string;
  prompt_id: string;
  timestamp: number;
  interaction_type: 'shake' | 'view' | 'generate';
}

export interface FrameRequest {
  untrustedData: {
    fid: number;
    url: string;
    messageHash: string;
    timestamp: number;
    network: number;
    buttonIndex: number;
    castId: {
      fid: number;
      hash: string;
    };
  };
  trustedData: {
    messageBytes: string;
  };
}
