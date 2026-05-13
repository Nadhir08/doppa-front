import { Image } from 'next/image';

interface AvatarProps {
  src: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  radius?: 'full' | 'md' | 'lg';
  className?: string;
}

const Avatar = ({
  src,
  alt = '',
  size = 'md',
  radius = 'full',
  className = ''
}: AvatarProps) => {
  const sizeMap = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16'
  };

  const radiusMap = {
    full: 'rounded-full',
    md: 'rounded-md',
    lg: 'rounded-lg'
  };

  return (
    <Image
      src={src}
      alt={alt}
      className={`${sizeMap[size]} ${radiusMap[radius]} object-cover ${className}`}
      priority
    />
  );
};

export default Avatar;