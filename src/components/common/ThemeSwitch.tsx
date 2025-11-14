'use client';

import React, { useEffect, useState } from 'react';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { useTheme } from 'next-themes';
import { MoonIcon, SunDimIcon } from 'lucide-react';

const ThemeSwitch = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex justify-center items-center space-x-4 py-8">
      <Label htmlFor="theme-switch" className="font-semibold text-sm flex items-center gap-1">
        Light <SunDimIcon className="size-7" />
      </Label>
      <Switch
        id="theme-switch"
        checked={theme === 'dark'}
        onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
      />
      <Label htmlFor="theme-switch" className="font-semibold text-sm flex items-center gap-1">
        Dark <MoonIcon className="size-5" />
      </Label>

    </div>
  );
};

export default ThemeSwitch;
