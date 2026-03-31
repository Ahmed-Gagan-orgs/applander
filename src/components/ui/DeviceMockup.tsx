'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { DeviceType } from '@/types/config';

interface DeviceMockupProps {
  screenshot: string;
  deviceType?: DeviceType;
  className?: string;
  priority?: boolean;
}

export function DeviceMockup({
  screenshot,
  deviceType = 'iphone-15-pro',
  className,
  priority = false,
}: DeviceMockupProps) {
  const deviceStyles = getDeviceStyles(deviceType);

  return (
    <div className={cn('relative', className)} style={{ width: deviceStyles.width }}>
      {/* Device frame */}
      <div
        className="relative overflow-hidden"
        style={{
          borderRadius: deviceStyles.borderRadius,
          border: deviceStyles.border,
          boxShadow: deviceStyles.boxShadow,
          aspectRatio: deviceStyles.aspectRatio,
          background: deviceStyles.frameColor,
          padding: deviceStyles.bezelWidth,
        }}
      >
        {/* Dynamic Island (iPhone 15 Pro) */}
        {deviceType === 'iphone-15-pro' && (
          <div
            className="absolute left-1/2 z-10 -translate-x-1/2 bg-black"
            style={{
              top: deviceStyles.bezelWidth,
              width: '35%',
              height: '3.2%',
              borderRadius: '20px',
              marginTop: '8px',
            }}
          />
        )}

        {/* Notch (iPhone 14) */}
        {deviceType === 'iphone-14' && (
          <div
            className="absolute left-1/2 z-10 -translate-x-1/2 bg-black"
            style={{
              top: deviceStyles.bezelWidth,
              width: '40%',
              height: '3.6%',
              borderRadius: '0 0 20px 20px',
            }}
          />
        )}

        {/* Screen */}
        <div
          className="relative h-full w-full overflow-hidden bg-black"
          style={{ borderRadius: `calc(${deviceStyles.borderRadius} - ${deviceStyles.bezelWidth})` }}
        >
          <Image
            src={screenshot}
            alt="App screenshot"
            fill
            className="object-cover"
            priority={priority}
            sizes="(max-width: 768px) 280px, 320px"
          />
        </div>
      </div>
    </div>
  );
}

function getDeviceStyles(deviceType: DeviceType) {
  switch (deviceType) {
    case 'iphone-15-pro':
      return {
        width: '280px',
        aspectRatio: '393/852',
        borderRadius: '48px',
        border: '3px solid #2A2A2E',
        boxShadow:
          '0 0 0 1px rgba(255,255,255,0.1), 0 20px 60px rgba(0,0,0,0.4), inset 0 0 0 1px rgba(255,255,255,0.05)',
        frameColor: '#1A1A1E',
        bezelWidth: '4px',
      };
    case 'iphone-14':
      return {
        width: '280px',
        aspectRatio: '390/844',
        borderRadius: '44px',
        border: '3px solid #333',
        boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
        frameColor: '#1A1A1A',
        bezelWidth: '4px',
      };
    case 'ipad':
      return {
        width: '480px',
        aspectRatio: '820/1180',
        borderRadius: '24px',
        border: '3px solid #333',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        frameColor: '#1A1A1A',
        bezelWidth: '6px',
      };
    case 'android':
      return {
        width: '280px',
        aspectRatio: '412/915',
        borderRadius: '32px',
        border: '3px solid #333',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        frameColor: '#1A1A1A',
        bezelWidth: '4px',
      };
  }
}
