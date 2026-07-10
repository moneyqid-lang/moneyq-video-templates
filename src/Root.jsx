import React from 'react';
import { registerRoot, Composition } from 'remotion';
import { DailyTip } from './daily/DailyTip.jsx';
import { FactBomb } from './daily/FactBomb.jsx';
import { Challenge } from './daily/Challenge.jsx';
import { MentorWise } from './hero/MentorWise.jsx';
import { FeatureDeepDive } from './hero/FeatureDeepDive.jsx';

const FPS = 30;

const dailyDefaultProps = {
  hook: 'Tahukah Kamu?',
  tip1: 'Mulai dengan Rp10.000',
  tip2: 'Konsisten setiap hari',
  tip3: 'Gunakan fitur Nabung Otomatis',
};

const Root = () => {
  return (
    <>
      <Composition
        id="DailyTip"
        component={DailyTip}
        durationInFrames={15 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={dailyDefaultProps}
      />
      <Composition
        id="FactBomb"
        component={FactBomb}
        durationInFrames={10 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          hook: 'Fakta Keuangan',
          fact1: 'Hanya 30% orang Indonesia punya dana darurat',
          fact2: 'Investasi sejak dini bisa tumbuh 10x lipat',
          fact3: 'Inflasi mengikis nilai uang 3-5% per tahun',
          source: 'OJK 2024',
        }}
      />
      <Composition
        id="Challenge"
        component={Challenge}
        durationInFrames={12 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          hook: 'Ikuti Tantangan 7 Hari!',
          challenge: 'Catat semua pengeluaran harianmu',
          prize: 'E-wallet Rp50.000',
          steps: [],
        }}
      />
      <Composition
        id="MentorWise"
        component={MentorWise}
        durationInFrames={14 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          mentorName: 'Andi Winata',
          tagline: 'The best time to start investing was yesterday. The second best time is now.',
          sellingPoint1: 'Financial planner bersertifikasi',
          sellingPoint2: '10+ tahun pengalaman',
          sellingPoint3: 'Bimbingan pribadi lewat chat',
        }}
      />
      <Composition
        id="FeatureDeepDive"
        component={FeatureDeepDive}
        durationInFrames={13 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          featureName: 'Nabung Otomatis',
          benefit1: 'Potong gaji langsung ke tabungan',
          benefit2: 'Atur nominal dan jadwal fleksibel',
          benefit3: 'Lihat progres lewat dashboard',
          statLine: 'Rata-rata pengguna nabung Rp350.000/bulan',
        }}
      />
    </>
  );
};

registerRoot(Root);
