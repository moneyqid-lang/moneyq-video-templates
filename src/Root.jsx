import React from 'react';
import { registerRoot, Composition } from 'remotion';
import { DailyTip } from './daily/DailyTip.jsx';
import { DailyTipLottie } from './daily/DailyTipLottie.jsx';
import { DailyTipPro } from './daily/DailyTipPro.jsx';
import { FactBomb } from './daily/FactBomb.jsx';
import { FactBombPro } from './daily/FactBombPro.jsx';
import { Challenge } from './daily/Challenge.jsx';
import { ChallengePro } from './daily/ChallengePro.jsx';
import { MentorWise } from './hero/MentorWise.jsx';
import { MentorWisePro } from './hero/MentorWisePro.jsx';
import { FeatureDeepDive } from './hero/FeatureDeepDive.jsx';
import { FeatureDeepDivePro } from './hero/FeatureDeepDivePro.jsx';
import { DynamicVideo } from './daily/DynamicVideo.jsx';
import { FinanceFlow, NeonTips, KineticTypography } from './daily/GenerativeShowcase.jsx';
import { CinematicEngine } from './cinematic/CinematicEngine.jsx';

const FPS = 30;

const dailyDefaultProps = {
  hook: 'Tahukah Kamu?',
  tip1: 'Mulai dengan Rp10.000',
  tip2: 'Konsisten setiap hari',
  tip3: 'Gunakan fitur Nabung Otomatis',
  voText: 'Tahukah Kamu? Ada tips hemat yang wajib kamu coba! Mulai catat semua pengeluaran harianmu. Kurangi jajan di luar, masak sendiri di rumah. Manfaatkan fitur Nabung Otomatis MoneyQ. Download MoneyQ sekarang, gratis!',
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
        id="DailyTipLottie"
        component={DailyTipLottie}
        durationInFrames={15 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={dailyDefaultProps}
      />
      <Composition
        id="DailyTipPro"
        component={DailyTipPro}
        durationInFrames={15 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          ...dailyDefaultProps,
          pillar: 'tips_hemat',
        }}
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
        id="FactBombPro"
        component={FactBombPro}
        durationInFrames={15 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          hook: 'Fakta Keuangan',
          fact1: 'Hanya 30% orang Indonesia punya dana darurat',
          fact2: 'Investasi sejak dini bisa tumbuh 10x lipat',
          fact3: 'Inflasi mengikis nilai uang 3-5% per tahun',
          source: 'OJK 2024',
          voText: 'Fakta keuangan yang wajib kamu tahu. Hanya tiga puluh persen orang Indonesia punya dana darurat. Investasi sejak dini bisa tumbuh sepuluh kali lipat. Inflasi mengikis nilai uang tiga sampai lima persen setiap tahun. Download MoneyQ sekarang, gratis!',
          pillar: 'fakta_finansial',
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
        id="ChallengePro"
        component={ChallengePro}
        durationInFrames={15 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          hook: 'Ikuti Tantangan 7 Hari!',
          challenge: 'Catat semua pengeluaran harianmu',
          prize: 'E-wallet Rp50.000',
          steps: [],
          voText: 'Ikuti tantangan tujuh hari! Catat semua pengeluaran harianmu selama tujuh hari berturut-turut. Hadiah e-wallet lima puluh ribu rupiah. Download MoneyQ dan ikuti tantangannya sekarang!',
          pillar: 'challenge',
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
        id="MentorWisePro"
        component={MentorWisePro}
        durationInFrames={16 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          mentorName: 'MoneyQ Mentor',
          tagline: 'Tips keuangan praktis untuk masa depanmu',
          sellingPoint1: 'Tips keuangan praktis',
          sellingPoint2: 'Panduan investasi pemula',
          sellingPoint3: 'Strategi nabung otomatis',
          voText: 'Belajar dari mentor terbaik. Tips keuangan praktis untuk masa depanmu. Panduan investasi pemula yang mudah dipahami. Strategi nabung otomatis tanpa ribet. Download MoneyQ sekarang, gratis!',
          pillar: 'mentor_wise',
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
      <Composition
        id="FeatureDeepDivePro"
        component={FeatureDeepDivePro}
        durationInFrames={15 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          featureName: 'Nabung Otomatis',
          benefit1: 'Potong gaji langsung ke tabungan',
          benefit2: 'Atur nominal dan jadwal fleksibel',
          benefit3: 'Lihat progres lewat dashboard',
          statLine: 'Rata-rata pengguna nabung Rp350.000/bulan',
          voText: 'Fitur unggulan Nabung Otomatis. Potong gaji langsung ke tabungan. Atur nominal dan jadwal fleksibel. Lihat progres lewat dashboard. Rata-rata pengguna nabung tiga ratus lima puluh ribu per bulan. Download MoneyQ sekarang!',
          pillar: 'feature_deep_dive',
        }}
      />
      <Composition
        id="DynamicVideo"
        component={DynamicVideo}
        durationInFrames={15 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          videoUrl: '',
          hook: 'Tips Hemat Hari Ini',
          tips: ['Mulai catat pengeluaran', 'Kurangi jajan di luar', 'Gunakan MoneyQ'],
          cta: 'Download Sekarang!',
          voText: 'Tips hemat hari ini. Mulai catat semua pengeluaranmu. Kurangi jajan di luar, masak sendiri di rumah. Gunakan fitur Nabung Otomatis MoneyQ. Download sekarang, gratis!',
          style: 'energetic',
        }}
      />
      <Composition
        id="FinanceFlow"
        component={FinanceFlow}
        durationInFrames={10 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          hook: 'Tips Hemat: Kurangi Jajan!',
          tips: ['Catat semua pengeluaran', 'Masak sendiri di rumah', 'Gunakan MoneyQ'],
          voText: 'Tips hemat hari ini. Mulai catat semua pengeluaranmu. Kurangi jajan di luar, masak sendiri di rumah. Gunakan fitur Nabung Otomatis MoneyQ. Download sekarang, gratis!',
          pillar: 'tips_hemat',
        }}
      />
      <Composition
        id="NeonTips"
        component={NeonTips}
        durationInFrames={10 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          hook: 'Fakta Keuangan',
          tips: ['70% orang Indonesia belum punya dana darurat', 'Inflasi mengikis uang 5% per tahun', 'Mulai investasi dari Rp10.000'],
          voText: 'Fakta keuangan yang wajib kamu tahu. Tujuh puluh persen orang Indonesia belum punya dana darurat. Inflasi mengikis nilai uang lima persen setiap tahun. Mulai investasi sekarang, bahkan dari sepuluh ribu rupiah. Download MoneyQ, gratis!',
          pillar: 'fakta_finansial',
        }}
      />
      <Composition
        id="KineticTypography"
        component={KineticTypography}
        durationInFrames={18 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          hook: 'Tahukah Kamu?',
          tips: ['Menabung 10% gaji = dana darurat 6 bulan', 'Kurangi kopi Rp30k = hemat Rp900k/bulan', 'MoneyQ bantu atur semuanya otomatis'],
          voText: 'Tahukah kamu? Menabung sepuluh persen gaji bisa bikin dana darurat enam bulan. Kurangi beli kopi tiga puluh ribu sehari, hemat sembilan ratus ribu sebulan. MoneyQ bantu atur semuanya otomatis. Download sekarang, gratis!',
          pillar: 'edukasi_siklus',
        }}
      />
      <Composition
        id="CinematicEngine"
        component={CinematicEngine}
        durationInFrames={10 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          hook: 'Tips Hemat: Kurangi Jajan!',
          tips: ['Catat semua pengeluaran', 'Masak sendiri di rumah', 'Gunakan MoneyQ'],
          cta: 'Download Sekarang!',
          voText: 'Tips hemat hari ini. Mulai catat semua pengeluaranmu. Kurangi jajan di luar, masak sendiri di rumah. Gunakan fitur Nabung Otomatis MoneyQ. Download sekarang, gratis!',
          pillar: 'tips_hemat',
          envStyle: 'dark',
          objectStyle: 'coins',
          textAnimation: 'word-by-word',
        }}
      />
    </>
  );
};

registerRoot(Root);
