import React from 'react';

const BotAvatar = () => {
  return (
    <img
      src={'/assets/images/botLogo.png'}
      alt="Bot avatar"
      style={{
        width: '48px',
        height: '48px',
        objectFit: 'contain',
        display: 'block',
        borderRadius: '50%'
      }}
      loading="lazy"
    />
  );
};

export default BotAvatar;
