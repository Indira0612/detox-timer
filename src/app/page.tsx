'use client';

import { useState, useEffect } from 'react';
import { Settings, Ban, Bell, Smartphone, TrendingUp, Trophy, Star, Coffee, Film } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Timer } from '@/components/focus-flow/timer';
import { SettingsDialog } from '@/components/focus-flow/settings-dialog';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { FocusChart } from '@/components/focus-flow/focus-chart';
import { Progress } from '@/components/ui/progress';


export default function Home() {
  const [duration, setDuration] = useState(25); // in minutes
  const [blockedApps, setBlockedApps] = useState<string[]>(['Social Media', 'News', 'Games']);
  const [reminderTime, setReminderTime] = useState('09:00');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [focusSessions, setFocusSessions] = useState(3);
  const totalSessionsForReward = 5;

  const rewards = [
    { name: '15-Minute Break', icon: Coffee, sessions: 1 },
    { name: 'Watch a Video', icon: Film, sessions: 3 },
    { name: 'Super Focus Badge', icon: Star, sessions: 5 },
  ];

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSaveSettings = (newSettings: {
    duration: number;
    blockedApps: string[];
    reminderTime: string;
  }) => {
    setDuration(newSettings.duration);
    setBlockedApps(newSettings.blockedApps);
    setReminderTime(newSettings.reminderTime);
  };

  if (!isMounted) {
    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background p-4">
            <div className="text-primary">Loading...</div>
        </div>
    )
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background p-4 font-body selection:bg-primary/20">
        <header className="absolute top-4 right-4">
          <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => setIsSettingsOpen(true)}>
                  <Settings className="h-6 w-6" />
                  <span className="sr-only">Settings</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                  <p>Settings</p>
              </TooltipContent>
          </Tooltip>
        </header>

        <main className="w-full max-w-md mx-auto">
          <Card className="w-full shadow-2xl bg-card/80 backdrop-blur-sm border-white/20 rounded-2xl">
            <CardHeader className="text-center pt-8">
              <div className="flex justify-center items-center mb-2">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary drop-shadow-lg">
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 8V12L15 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <CardTitle className="text-3xl font-headline font-bold text-foreground">FocusFlow</CardTitle>
              <CardDescription className="text-muted-foreground">Your space for deep work.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6 p-6">
              <Timer initialMinutes={duration} />
              
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="progress">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Progress
                  </TabsTrigger>
                  <TabsTrigger value="rewards">
                    <Trophy className="h-4 w-4 mr-2" />
                    Rewards
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="mt-4">
                  <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="bg-card/50">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                          Blocked Apps
                        </CardTitle>
                        <Ban className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        {blockedApps.length > 0 ? (
                          <div className="text-sm text-muted-foreground space-y-1">
                            {blockedApps.slice(0, 2).map((app, index) => (
                              <div key={index} className="flex items-center gap-2 truncate">
                                <Smartphone className="h-3 w-3 flex-shrink-0" />
                                <span className="truncate">{app}</span>
                              </div>
                            ))}
                            {blockedApps.length > 2 && <p className="text-xs pt-1">...and more</p>}
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground">No apps blocked.</p>
                        )}
                      </CardContent>
                    </Card>
                    <Card className="bg-card/50">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                          Daily Reminder
                        </CardTitle>
                        <Bell className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{reminderTime}</div>
                        <p className="text-xs text-muted-foreground">
                          Daily nudge to start focusing.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                <TabsContent value="progress" className="mt-4">
                    <FocusChart />
                </TabsContent>
                <TabsContent value="rewards" className="mt-4">
                  <Card className="bg-card/50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Trophy className="w-6 h-6 text-accent" />
                        Your Rewards
                      </CardTitle>
                      <CardDescription>Complete focus sessions to unlock rewards.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                       <div className="space-y-1">
                          <p className="text-sm font-medium text-muted-foreground">
                            Next reward: {focusSessions}/{totalSessionsForReward} sessions completed
                          </p>
                          <Progress value={(focusSessions / totalSessionsForReward) * 100} className="h-2" />
                        </div>
                      <div className="grid gap-4">
                        {rewards.map((reward) => (
                          <div
                            key={reward.name}
                            className={`flex items-center gap-4 p-3 rounded-lg transition-colors ${
                              focusSessions >= reward.sessions
                                ? 'bg-primary/10 text-primary-foreground'
                                : 'bg-muted/50 text-muted-foreground'
                            }`}
                          >
                            <reward.icon className={`w-8 h-8 p-1.5 rounded-full ${
                              focusSessions >= reward.sessions
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted-foreground/20'
                            }`} />
                            <div className="flex-1">
                              <p className="font-semibold">{reward.name}</p>
                              <p className="text-xs">
                                {focusSessions >= reward.sessions
                                  ? 'Unlocked!'
                                  : `Complete ${reward.sessions} session(s)`}
                              </p>
                            </div>
                            {focusSessions >= reward.sessions && (
                              <div className="flex items-center gap-1 text-sm font-semibold text-primary">
                                <Star className="w-4 h-4 fill-primary" />
                                Claimed
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </main>

        <SettingsDialog
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          onSave={handleSaveSettings}
          currentSettings={{ duration, blockedApps, reminderTime }}
        />
        
        <footer className="text-center p-4 mt-4 text-muted-foreground text-sm">
          <p>Press <kbd className="px-2 py-1.5 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-lg">Space</kbd> to start/pause the timer.</p>
        </footer>
      </div>
    </TooltipProvider>
  );
}
