import React from 'react';

const BotAvatar = () => {
  return (
    <img
      src={'/assets/images/botLogo.png'}
      alt="Bot avatar"
      style={{
        width: '28px',
        height: '28px',
        objectFit: 'contain',
        display: 'block',
        borderRadius: '50%'
      }}
      loading="lazy"
    />
  );
};

export default BotAvatar;
