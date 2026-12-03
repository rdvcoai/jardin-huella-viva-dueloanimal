import React from 'react';

interface ChristmasGiftIconProps {
  giftId: string;
  fallbackEmoji: string;
  size?: number;
}

export const ChristmasGiftIcon: React.FC<ChristmasGiftIconProps> = ({
  giftId,
  fallbackEmoji,
  size = 17,
}) => {
  if (giftId === 'corona-navidena' || giftId.startsWith('corona-navidena-')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <circle cx="12" cy="12" r="7.5" stroke="#3c7a57" strokeWidth="3.2" />
        <circle cx="12" cy="12" r="7.5" stroke="#5aa378" strokeWidth="1.2" strokeDasharray="2 2.5" />
        <circle cx="8.5" cy="7.2" r="1.2" fill="#c94a4a" />
        <circle cx="15.8" cy="8.5" r="1.2" fill="#d9a441" />
        <circle cx="15" cy="16.2" r="1.2" fill="#c94a4a" />
        <path d="M10 18.5L12 16.5L14 18.5" stroke="#c94a4a" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (giftId === 'bota-navidena' || giftId.startsWith('bota-navidena-')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <path
          d="M9 5H15V13.2C15 14.3 15.6 15.1 16.8 15.6C18.3 16.2 19 17.5 18.4 18.9C17.8 20.2 16.3 20.6 14.2 20.1L9.5 18.9C8.5 18.6 8 17.8 8 16.6V6C8 5.4 8.4 5 9 5Z"
          fill="#c94a4a"
        />
        <rect x="7.4" y="4" width="8.2" height="3.2" rx="1.4" fill="#faf7f2" stroke="#d9cfc0" strokeWidth="0.8" />
      </svg>
    );
  }

  if (giftId === 'bastoncito-navideno' || giftId.startsWith('bastoncito-navideno-')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <path
          d="M15.5 8.5C15.5 6 13.7 4.2 11.4 4.2C9 4.2 7.5 5.9 7.5 8.2V19.5"
          stroke="#ffffff"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M15.5 8.5C15.5 6 13.7 4.2 11.4 4.2C9 4.2 7.5 5.9 7.5 8.2V19.5"
          stroke="#c94a4a"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeDasharray="2.5 2.8"
        />
      </svg>
    );
  }

  if (giftId === 'arbolito-navidad' || giftId.startsWith('arbolito-navidad-')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <path d="M12 3.5L16.2 9.5H13.8L17.4 14.5H14.5L18 19H6L9.5 14.5H6.6L10.2 9.5H7.8L12 3.5Z" fill="#3f7d58" />
        <rect x="10.7" y="19" width="2.6" height="2.4" rx="0.5" fill="#8b6242" />
        <circle cx="12" cy="3.2" r="1.2" fill="#e0b24b" />
        <circle cx="10.8" cy="11.5" r="0.9" fill="#e67373" />
        <circle cx="13.6" cy="15.5" r="0.9" fill="#f2d272" />
      </svg>
    );
  }

  return <span aria-hidden="true">{fallbackEmoji}</span>;
};
