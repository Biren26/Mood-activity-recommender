"use client"

import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Leaf,
  Pencil,
  Flame,
  CheckCircle2,
  Circle,
  PlayCircle,
  Activity,
  Music,
  Heart,
  Home,
  BarChart2,
  BookOpen,
  User,
  Plus
} from 'lucide-react';
import Image from 'next/image';

const moodData = [
  { day: 'Mon', value: 3 },
  { day: 'Tue', value: 2 },
  { day: 'Wed', value: 4 },
  { day: 'Thu', value: 5 },
  { day: 'Fri', value: 4 },
  { day: 'Sat', value: 3 },
  { day: 'Sun', value: 4 },
];

export default function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6" />
            <span className="font-bold text-xl tracking-tight">Bloom Wellness</span>
          </div>
          <Avatar>
            <AvatarImage
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNnhn6KMF3R7Cn0l_8QTGxdM9bsTLwFzGsVr-R4Jtn8w2cNtEbxAJXlrxFmYPm64bgN0rAhH4YbAgcC72bBpqJE_6RmRqizySsMK1eqoWDjXBWC8YSbrD94gI9A3IzmPfj4K7K6voWwtlmzJLWxPmoyly70BJrORAXrntqKSKO_bvdRKDiF7_eXqcZIApXeDoSYJ-l3fHVjo8D5FNZmyC6crSXZNjssbHk-XSuXMRQvyPlfmm_Z9T7MQ"
              alt="Biren"
            />
            <AvatarFallback>B</AvatarFallback>
          </Avatar>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8 space-y-8 max-w-7xl">
        {/* Greeting Section */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold tracking-tight">Good afternoon, Biren</h1>
            <Leaf className="h-6 w-6 text-primary" />
          </div>
          <p className="text-muted-foreground text-lg">How are you feeling today?</p>
        </div>

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Today's Mood */}
          <Card className="flex flex-col h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xl">Today&apos;s Mood</CardTitle>
              <Button variant="ghost" size="sm" className="h-8 gap-1">
                <Pencil className="h-4 w-4" />
                Edit
              </Button>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center flex-1 py-6 gap-4">
              <div className="text-7xl">😌</div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-primary">Calm</h3>
                <p className="text-sm text-muted-foreground mt-1">Intensity: 3 / 5</p>
              </div>
              <div className="flex gap-1.5 w-full max-w-[200px] justify-center mt-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-1.5 flex-1 rounded-full bg-primary" />
                ))}
                {[4, 5].map((i) => (
                  <div key={i} className="h-1.5 flex-1 rounded-full bg-muted" />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Your Streak */}
          <Card className="flex flex-col h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl">Your Streak</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center flex-1 py-6">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
                <Flame className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold">7 days</h3>
              <p className="text-sm text-muted-foreground mt-1 mb-6 font-medium uppercase tracking-wider">Keep going!</p>
              
              <div className="flex justify-between w-full max-w-[280px]">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <span className="text-[10px] font-bold text-muted-foreground">{day}</span>
                    {i < 5 ? (
                      <CheckCircle2 className="h-5 w-5 text-primary fill-primary/10" />
                    ) : i === 5 ? (
                      <Circle className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <Circle className="h-5 w-5 text-primary" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recommended for You */}
          <Card className="flex flex-col h-full lg:row-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xl">Recommended for You</CardTitle>
              <Button variant="link" className="text-xs uppercase font-bold text-primary p-0">View all</Button>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              {[
                {
                  title: '10 Min Yoga Flow',
                  desc: 'Release tension & relax',
                  time: '15 min',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWaJKQvUC4Fxb12MX5fdceapnMfU_3egug4WtuJMqGukif2rVz75vJGD7QM1sm4jIHa4pKGTN_ZHZYC3etiRVpz9jGYo2jye8_PLKl9v1hzKQhqhbYc-ZYb_IQUzHQsmzCSOIaCJq9UJhoTQ6oQMcebLvwXFhN2-elohN5faTvriV1UiMf1etkYYAt3LAtmWu4T9I8NkTUS-GR_LEMBO6E8hSOJvZ02Tphou698Ugf6h_-q1pHn5Q6eQ'
                },
                {
                  title: 'Calm Music Playlist',
                  desc: 'Soothing sounds for you',
                  time: 'Any',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1Pn4UIuBLnAqDbxlP1mpkRtkNxQ0aJ-wcCkYU8R1Yq7Q0dFXXBTDYWJ9rzingg02-kV3Z-Fr1atnEmL9KyZJsXH-gRq0epeYnzp5RGsbH8aFvoNo2LibfZnl-w3dmPKBLvTvsuAWt28R97wKkz-LrDm5M_QSZX3c8dJD89Ns8VCMe6n0oq3FL4VB0P9sSsnJcKejZHEjkvMgKCvX1sBJpac2JKgpcWKu4MXMgK-Z6_r-5RR1yQ51PtA'
                },
                {
                  title: 'Guided Meditation',
                  desc: 'Let go of stress',
                  time: '10 min',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBh265tFnzXeGsMFPzPzJhyjaA6C0i-Bdlc4kYEEsrxOImpNTSQSe9TPjL97Xv2pOpBgTlyI0zYYrzc6zNF73F9ntOuiiLI4xaxuVL7Rrpt0TbJWCDOShyVU1GOd-dBgJI1BiwaeC65xDr07DWf2XQeQhyu8HPjZXMu3JetQDinYiKu_H1IIbrTc_ms06U6mZrgSQ_MK2vcwuQTxbTpFAQtHhy9ty0bBBVP01BWowXGlW3Lp7sF-ZSRlw'
                }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-2 -mx-2 hover:bg-muted/50 rounded-xl transition-colors cursor-pointer group">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={item.img} alt={item.title} fill className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold truncate">{item.title}</h4>
                    <p className="text-sm text-muted-foreground truncate">{item.desc}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span className="text-xs font-medium text-muted-foreground uppercase">{item.time}</span>
                    <PlayCircle className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Mood History */}
          <Card className="md:col-span-2 lg:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-baseline gap-2">
                Mood History
                <span className="text-sm font-normal text-muted-foreground">(This Week)</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={moodData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
                    <XAxis 
                      dataKey="day" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#71717a' }}
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      tick={false}
                      domain={[0, 6]}
                    />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      labelStyle={{ fontWeight: 'bold', color: '#09090b', marginBottom: '4px' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#18181b" 
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#ffffff', stroke: '#18181b', strokeWidth: 2 }}
                      activeDot={{ r: 6, fill: '#18181b' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Today's Activities */}
          <Card className="md:col-span-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl">Today&apos;s Activities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Heart className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Morning Meditation</p>
                    <p className="text-xs text-muted-foreground uppercase font-medium">10 min</p>
                  </div>
                </div>
                <CheckCircle2 className="h-6 w-6 text-primary fill-primary/10" />
              </div>

              <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Music className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Calm Music</p>
                    <p className="text-xs text-muted-foreground uppercase font-medium">20 min</p>
                  </div>
                </div>
                <CheckCircle2 className="h-6 w-6 text-primary fill-primary/10" />
              </div>

              <div className="flex items-center justify-between p-3 bg-secondary/30 opacity-60 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center">
                    <Activity className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Yoga Flow</p>
                    <p className="text-xs text-muted-foreground uppercase font-medium">15 min</p>
                  </div>
                </div>
                <Circle className="h-6 w-6 text-muted-foreground" />
              </div>
              
              <div className="pt-4">
                 <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">2 / 4 completed</span>
                </div>
                <Progress value={50} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Weekly Insight */}
          <Card className="bg-primary text-primary-foreground overflow-hidden relative md:col-span-1 lg:col-span-1">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-5 w-5" />
                <h3 className="font-semibold text-lg">Weekly Insight</h3>
              </div>
              <div className="relative z-10 max-w-[70%]">
                <p className="text-base font-medium mb-2 leading-tight">You felt most calm on Thursday.</p>
                <p className="text-sm opacity-80">Great job taking care of yourself!</p>
              </div>
              <div className="absolute bottom-0 right-0 w-32 h-32 opacity-90 pointer-events-none grayscale sepia-[0.3]">
                <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuArzQ4NiXTXwWlZ3qFV3O0ujfjVW5BSttrEn0ItJdSkQkT9L-rRMQY_9T-LLAVhj0rIY7me2bfZkMJWe00XFOikqSxSlMc14SITZPj95kU4P8LImcaMNGqf489H3ARPLxWGTbaxLm-GNBWtkNZnRhQZeqr-4vPlQ8aCixEZ-WhxouVcIbuHl4NGYCr1I0AGSE9UkbQzibZHH9ci0qbm7-YOw5pQ3p59Pc52XRpAe1742FAaJz6GD0P1lw"
                  alt="Insight Illustration"
                  fill
                  className="object-contain object-bottom right-0 mix-blend-luminosity"
                  referrerPolicy="no-referrer"
                />
              </div>
            </CardContent>
          </Card>

           {/* Nurturing Illustration */}
           <Card className="md:col-span-2 overflow-hidden relative min-h-[220px] flex items-center bg-secondary/30">
            <div className="p-8 relative z-10 w-1/2">
              <h3 className="text-2xl md:text-3xl font-bold leading-tight mb-3">You deserve to feel good.</h3>
              <p className="text-muted-foreground text-lg">Take a moment for yourself today. 🤍</p>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-1/2 grayscale contrast-125 brightness-110">
              <Image 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoJwhhEklrSfDcpBIYvuMhhQpstNKhUFrVN0OSD4s0eNnUWAbBiBrhIuhBjNCU9Kz5lG3nnyqfTx1vQuOPY3nwslOJ1hnWHIRYLWrYyDOg4FCEEFn22-RBewdQfBET72-r5eHcSGw96EXbitq8kOrZozOlYLOZkrMhNbfLJVAM_1Ga6jWXw3Tv0Gec9B9tMgF6fcqJf_5UgV7xzO3xTiPu3obJ7RHd_enwGHF7iueCH7Nw7OVjxn_qSg"
                alt="Relaxing"
                fill
                className="object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </Card>

          {/* Your Progress */}
          <Card className="md:col-span-1">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xl">Your Progress</CardTitle>
              <span className="text-xs font-bold text-primary uppercase">This Month</span>
            </CardHeader>
            <CardContent className="pt-4 grid grid-cols-2 gap-4">
              <div className="bg-secondary/50 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center mb-2 shadow-sm">
                  <Leaf className="h-5 w-5 text-primary" />
                </div>
                <p className="text-2xl font-bold">57</p>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mt-1">Total Sessions</p>
              </div>
              <div className="bg-secondary/50 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center mb-2 shadow-sm">
                  <Heart className="h-5 w-5 text-primary" />
                </div>
                <p className="text-2xl font-bold">20</p>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mt-1">Meditations</p>
              </div>
              <div className="bg-secondary/50 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center mb-2 shadow-sm">
                  <Activity className="h-5 w-5 text-primary" />
                </div>
                <p className="text-2xl font-bold">14</p>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mt-1">Exercises</p>
              </div>
              <div className="bg-secondary/50 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center mb-2 shadow-sm">
                  <Music className="h-5 w-5 text-primary" />
                </div>
                <p className="text-2xl font-bold">18</p>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mt-1">Music</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-3 bg-background border-t md:hidden">
        <button className="flex flex-col items-center justify-center text-primary px-4 py-1">
          <Home className="h-6 w-6 mb-1" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Home</span>
        </button>
        <button className="flex flex-col items-center justify-center text-muted-foreground hover:text-primary transition-colors px-4 py-1">
          <BarChart2 className="h-6 w-6 mb-1" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Insights</span>
        </button>
        <button className="flex flex-col items-center justify-center text-muted-foreground hover:text-primary transition-colors px-4 py-1">
          <BookOpen className="h-6 w-6 mb-1" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Library</span>
        </button>
        <button className="flex flex-col items-center justify-center text-muted-foreground hover:text-primary transition-colors px-4 py-1">
          <User className="h-6 w-6 mb-1" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Profile</span>
        </button>
      </nav>

      {/* FAB - Hidden on desktop, visible on mobile */}
      <button className="fixed bottom-24 right-4 w-14 h-14 rounded-2xl bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform z-40 md:hidden">
        <Plus className="h-8 w-8" />
      </button>
    </div>
  );
}
