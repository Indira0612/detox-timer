'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface SettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (settings: {
    duration: number;
    blockedApps: string[];
    reminderTime: string;
  }) => void;
  currentSettings: {
    duration: number;
    blockedApps: string[];
    reminderTime: string;
  };
}

export function SettingsDialog({
  isOpen,
  onClose,
  onSave,
  currentSettings,
}: SettingsDialogProps) {
  const [hours, setHours] = useState(Math.floor(currentSettings.duration / 60));
  const [minutes, setMinutes] = useState(currentSettings.duration % 60);
  const [blockedApps, setBlockedApps] = useState(currentSettings.blockedApps.join('\n'));
  const [reminderTime, setReminderTime] = useState(currentSettings.reminderTime);
  
  useEffect(() => {
    if (isOpen) {
      setHours(Math.floor(currentSettings.duration / 60));
      setMinutes(currentSettings.duration % 60);
      setBlockedApps(currentSettings.blockedApps.join('\n'));
      setReminderTime(currentSettings.reminderTime);
    }
  }, [currentSettings, isOpen]);

  const handleSave = () => {
    const totalMinutes = (Number(hours) || 0) * 60 + (Number(minutes) || 0);
    onSave({
      duration: totalMinutes > 0 ? totalMinutes : 25,
      blockedApps: blockedApps.split('\n').filter(app => app.trim() !== ''),
      reminderTime,
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Customize your FocusFlow sessions. Changes will apply to the next session.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
           <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">
              Duration
            </Label>
            <div className="col-span-3 grid grid-cols-2 gap-2">
                <div>
                    <Input
                      id="hours"
                      type="number"
                      min="0"
                      value={hours}
                      onChange={(e) => setHours(Number(e.target.value))}
                      placeholder="Hours"
                    />
                     <Label htmlFor="hours" className="text-xs text-muted-foreground pl-1">Hours</Label>
                </div>
                 <div>
                    <Input
                      id="minutes"
                      type="number"
                      min="0"
                      max="59"
                      value={minutes}
                      onChange={(e) => setMinutes(Number(e.target.value))}
                      placeholder="Minutes"
                    />
                    <Label htmlFor="minutes" className="text-xs text-muted-foreground pl-1">Minutes</Label>
                </div>
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="reminderTime" className="text-right">
              Reminder
            </Label>
            <Input
              id="reminderTime"
              type="time"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="blockedApps" className="text-right pt-2">
              Blocked Apps
            </Label>
            <Textarea
              id="blockedApps"
              value={blockedApps}
              onChange={(e) => setBlockedApps(e.target.value)}
              className="col-span-3"
              placeholder="Enter one app or site per line..."
              rows={4}
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" onClick={handleSave}>
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
