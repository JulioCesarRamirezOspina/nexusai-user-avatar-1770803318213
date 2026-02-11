'use client';

import * as React from 'react';
import { User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export interface UserAvatarProps {
  src?: string;
  alt?: string;
  fallbackText?: string;
  name?: string;
  status?: 'online' | 'offline' | 'away' | 'busy';
  className?: string;
}

export function UserAvatar({
  src,
  alt = 'User Avatar',
  fallbackText,
  name,
  status,
  className,
}: UserAvatarProps) {
  const statusColorMap = {
    online: 'bg-emerald-500',
    offline: 'bg-slate-400',
    away: 'bg-amber-500',
    busy: 'bg-rose-500',
  };

  return (
    <div className={cn('flex items-center gap-4 p-4 rounded-lg shadow-md border bg-card text-card-foreground', className)}>
      <div className="relative">
        <Avatar className="h-12 w-12 border border-border/50 shadow-sm">
          <AvatarImage src={src} alt={alt} />
          <AvatarFallback className="bg-muted text-muted-foreground">
            {fallbackText ? (
              <span className="text-sm font-semibold">{fallbackText}</span>
            ) : (
              <User className="h-6 w-6" />
            )}
          </AvatarFallback>
        </Avatar>
        {status && (
          <span
            className={cn(
              'absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-background shadow-sm',
              statusColorMap[status]
            )}
            aria-hidden="true"
          />
        )}
      </div>
      {name && (
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-bold tracking-tight">{name}</span>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
              {status || 'offline'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserAvatar;
export { UserAvatar };