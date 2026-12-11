export interface DriveVideoItem {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  fallbackThumbnail: string;
  embedUrl: string;
  driveUrl: string;
}

export interface ProjectItem {
  number: string;
  name: string;
  category: string;
  summary: string;
  deliverables: string[];
  folderUrl: string;
  col1Top: string;
  col1TopFallback: string;
  col1TopVideoId: string;
  col1Bottom: string;
  col1BottomFallback: string;
  col1BottomVideoId: string;
  col2Tall: string;
  col2TallFallback: string;
  col2TallVideoId: string;
  videos: DriveVideoItem[];
}

export const CONTACT_INFO = {
  name: 'KM Abdul Kaium',
  email: 'kmthirty3@gmail.com',
  whatsappDisplay: '+880 1934 542259',
  whatsappUrl: 'https://wa.me/8801934542259',
  facebookDisplay: 'fb.com/kmthirty3',
  facebookUrl: 'https://fb.com/kmthirty3',
  driveFolderUrl:
    'https://drive.google.com/drive/folders/1T5xLbVoxJ1DyrfTgK-du2HLV-d1zN7y_?usp=drive_link',
};

const THUMBS = {
  heidelberg: '/src/assets/images/thumb_heidelberg_event_1796813043768.jpg',
  bwcw: '/src/assets/images/thumb_bwcw_couture_1796813048161.jpg',
  brandemAi: '/src/assets/images/thumb_brandem_ai_ads_1796813052613.jpg',
  anarkoli: '/src/assets/images/thumb_anarkoli_music_1796813047105.jpg',
  edubaseYt: '/src/assets/images/thumb_edubase_youtube_1796813048330.jpg',
  reelsInteriors: '/src/assets/images/thumb_reels_interiors_1796813048555.jpg',
  almajlish: '/src/assets/images/thumb_almajlish_promo_1796813548349.jpg',
  superbikeRocket: '/src/assets/images/thumb_superbike_rocket_1796813545635.jpg',
  brandemExperts: '/src/assets/images/thumb_brandem_experts_1796813543519.jpg',
  justOsthirHalo: '/src/assets/images/thumb_just_osthir_halo_1796813544708.jpg',
  talkingHeadCollage: '/src/assets/images/thumb_talking_head_collage_1796813544969.jpg',
  nusraatSlice: '/src/assets/images/thumb_nusraat_slice_1796813546311.jpg',
};

const makeVideo = (
  id: string,
  title: string,
  category: string,
  fallbackThumbnail: string,
  customThumbnail?: string,
): DriveVideoItem => ({
  id,
  title,
  category,
  thumbnail: customThumbnail ?? `https://drive.google.com/thumbnail?id=${id}&sz=w1280`,
  fallbackThumbnail,
  embedUrl: `https://drive.google.com/file/d/${id}/preview`,
  driveUrl: `https://drive.google.com/file/d/${id}/view`,
});

export const MARQUEE_VIDEOS: DriveVideoItem[] = [
  makeVideo(
    '1UwDw5AIb4lHGoM9vP-hrMcgZds907R_s',
    'BWCW — Bangladesh Wedding Couture Week 2023',
    'Cinematic Event',
    THUMBS.bwcw,
    THUMBS.bwcw,
  ),
  makeVideo(
    '15bhG8GdH8Y63wC-_0-EiiTEjglnDghLC',
    'Heidelberg Materials Product Launch Event',
    'Event Production',
    THUMBS.heidelberg,
    THUMBS.heidelberg,
  ),
  makeVideo(
    '1LCbxRQW4DSTxTacJ-stEf4kXrXNDkLCU',
    'Almajlish Arabian Restaurant Promo',
    'Commercial Film',
    THUMBS.almajlish,
    THUMBS.almajlish,
  ),
  makeVideo(
    '1KxE-AslbJXaDR9faFq0NiywY-qjkqtCi',
    'REHAB Fair 2025 Highlight Reel',
    'Cinematic Event',
    THUMBS.brandemExperts,
    THUMBS.brandemExperts,
  ),
  makeVideo(
    '1WJbjp2RN6VxUcAOuP0aNyTZ-9J0xL95z',
    'Brandem AI Commercial Ad',
    'Creative With AI',
    THUMBS.brandemAi,
    THUMBS.brandemAi,
  ),
  makeVideo(
    '1Om8TEvjPExFUbDlApTD1Xm5jEa1_cfgn',
    'AI Generated Superbike Commercial',
    'Creative With AI',
    THUMBS.superbikeRocket,
    THUMBS.superbikeRocket,
  ),
  makeVideo(
    '1tYawXbQ8reWwv3v2BZrc22h7uu1gQjdF',
    'DeniMax Jeans Campaign Film',
    'Commercial Ad',
    THUMBS.brandemAi,
  ),
  makeVideo(
    '1C5gLiUkukyIVEkuuEZvoK5KYpAnCj_1l',
    'AI Generated Promotional Spot',
    'Creative With AI',
    THUMBS.brandemAi,
  ),
  makeVideo(
    '1qkoe4WAaB1qzz_lWxCmnEBtBv_VSFmqw',
    'Nusraat Faria Editorial Shoot',
    'Influencer Visual',
    THUMBS.nusraatSlice,
    THUMBS.nusraatSlice,
  ),
  makeVideo(
    '1gLWa7xPHkShWTtacy_JmjWtMKHeS0y5b',
    'Rukaiya Jahan Chamak Shoot',
    'Influencer Visual',
    THUMBS.nusraatSlice,
  ),
  makeVideo(
    '1zfHenEYDnQMNFQ26N-9K-yeJgB-OBlxS',
    'Cinematic Short Reel by Rifat',
    'Short-Form Reel',
    THUMBS.reelsInteriors,
    THUMBS.reelsInteriors,
  ),
  makeVideo(
    '1ZHQEhe0MtlZMZCCsmyTahobYaS5UD4Z-',
    'Luxury Interior Visuals Showcase',
    'Interior Showcase',
    THUMBS.reelsInteriors,
  ),
  makeVideo(
    '1KeHtjl0RVSrBhHTuP6YPiCxTm_IHjfqb',
    'Wellness & Spa Visual Film',
    'Interior Showcase',
    THUMBS.reelsInteriors,
  ),
  makeVideo(
    '19SMi9KTXJ4iNJ5rrCxqAa524rqOOhjiK',
    'Edubase Long-Form YouTube Cut 01',
    'Long-Form YouTube',
    THUMBS.edubaseYt,
    THUMBS.edubaseYt,
  ),
  makeVideo(
    '1X_vx-vldHlMTjeaoxmKsRevxtUw5l9IM',
    'Talking Head Retention Edit 01',
    'Talking Head',
    THUMBS.talkingHeadCollage,
    THUMBS.talkingHeadCollage,
  ),
  makeVideo(
    '1EwzurhTWCbGE7EB2qRxXP8b3lGpZzqup',
    'Titlark Petwell Center Commercial',
    'Brand Commercial',
    THUMBS.edubaseYt,
  ),
  makeVideo(
    '1sBiRswe_-vhbUz2bLEpDg6geWFoOBLpg',
    'Just Osthir — Adib & Tosiba Begum',
    'Music Video',
    THUMBS.justOsthirHalo,
    THUMBS.justOsthirHalo,
  ),
  makeVideo(
    '1wfN7frhIn_QaK-xTE_U0s9Cyq9g2YIUG',
    'Mon Re — Tosiba & Sajeeb Bhuiyan',
    'Music Video',
    THUMBS.justOsthirHalo,
  ),
  makeVideo(
    '1KWqf0lyjtO9zFHtg-wR3kKF7YMWgvn6M',
    'Shomane-Shoman — Sathi Khan',
    'Music Video',
    THUMBS.anarkoli,
  ),
  makeVideo(
    '1BUfE27mrVz5KnJU9dhp87rVUJsLnUOj1',
    'Anarkoli Television Teaser Promo 1',
    'Television Work',
    THUMBS.anarkoli,
    THUMBS.anarkoli,
  ),
  makeVideo(
    '1r8aZNpmFSsO2gbRo9fO5xbAH_RlFwZXE',
    'Anarkoli Television Teaser Promo 2',
    'Television Work',
    THUMBS.anarkoli,
  ),
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'Cinematic Events & AI Brand Ads',
    category: 'Client Production',
    summary:
      'High-impact event highlight films, luxury runway coverage, and AI-enhanced brand commercials engineered for instant audience attention.',
    deliverables: ['Event Highlights', 'AI Commercial Spots', 'Color Grading'],
    folderUrl:
      'https://drive.google.com/drive/folders/1w6UP7EtR8zQyzy3PaMDifkRmeSpZdzt5',
    col1Top: THUMBS.brandemAi,
    col1TopFallback: THUMBS.brandemAi,
    col1TopVideoId: '1WJbjp2RN6VxUcAOuP0aNyTZ-9J0xL95z',
    col1Bottom: THUMBS.heidelberg,
    col1BottomFallback: THUMBS.heidelberg,
    col1BottomVideoId: '15bhG8GdH8Y63wC-_0-EiiTEjglnDghLC',
    col2Tall: THUMBS.bwcw,
    col2TallFallback: THUMBS.bwcw,
    col2TallVideoId: '1UwDw5AIb4lHGoM9vP-hrMcgZds907R_s',
    videos: [
      makeVideo(
        '15bhG8GdH8Y63wC-_0-EiiTEjglnDghLC',
        'Heidelberg Materials Product Launch Event',
        'Cinematic Event',
        THUMBS.heidelberg,
        THUMBS.heidelberg,
      ),
      makeVideo(
        '1UwDw5AIb4lHGoM9vP-hrMcgZds907R_s',
        'BWCW — Bangladesh Wedding Couture Week 2023',
        'Fashion Runway',
        THUMBS.bwcw,
        THUMBS.bwcw,
      ),
      makeVideo(
        '1LCbxRQW4DSTxTacJ-stEf4kXrXNDkLCU',
        'Almajlish Arabian Restaurant Promotional Video',
        'Brand Promo',
        THUMBS.almajlish,
        THUMBS.almajlish,
      ),
      makeVideo(
        '1KxE-AslbJXaDR9faFq0NiywY-qjkqtCi',
        'REHAB Fair 2025 Highlight Film',
        'Event Recap',
        THUMBS.brandemExperts,
        THUMBS.brandemExperts,
      ),
      makeVideo(
        '1WJbjp2RN6VxUcAOuP0aNyTZ-9J0xL95z',
        'Brandem AI Commercial Ad',
        'Creative With AI',
        THUMBS.brandemAi,
        THUMBS.brandemAi,
      ),
      makeVideo(
        '1Om8TEvjPExFUbDlApTD1Xm5jEa1_cfgn',
        'AI Generated Bike Commercial',
        'Creative With AI',
        THUMBS.superbikeRocket,
        THUMBS.superbikeRocket,
      ),
      makeVideo(
        '1tYawXbQ8reWwv3v2BZrc22h7uu1gQjdF',
        'DeniMax Jeans Commercial',
        'Fashion Ad',
        THUMBS.brandemAi,
      ),
    ],
  },
  {
    number: '02',
    name: 'Music Videos & TV Promos',
    category: 'Broadcast & Music',
    summary:
      'Beat-synced music video storytelling, atmospheric broadcast television teasers, and theatrical pacing built for maximum replay value.',
    deliverables: ['Rhythm Editing', 'TV Broadcast Teasers', 'Sound Design'],
    folderUrl:
      'https://drive.google.com/drive/folders/1qYc2VtWbxKu9JtxKdWHxXce70IQ1IgDb',
    col1Top: THUMBS.justOsthirHalo,
    col1TopFallback: THUMBS.justOsthirHalo,
    col1TopVideoId: '1sBiRswe_-vhbUz2bLEpDg6geWFoOBLpg',
    col1Bottom: THUMBS.brandemExperts,
    col1BottomFallback: THUMBS.brandemExperts,
    col1BottomVideoId: '1KWqf0lyjtO9zFHtg-wR3kKF7YMWgvn6M',
    col2Tall: THUMBS.anarkoli,
    col2TallFallback: THUMBS.anarkoli,
    col2TallVideoId: '1BUfE27mrVz5KnJU9dhp87rVUJsLnUOj1',
    videos: [
      makeVideo(
        '1sBiRswe_-vhbUz2bLEpDg6geWFoOBLpg',
        'Just Osthir — Adib & Tosiba Begum',
        'Music Video',
        THUMBS.justOsthirHalo,
        THUMBS.justOsthirHalo,
      ),
      makeVideo(
        '1wfN7frhIn_QaK-xTE_U0s9Cyq9g2YIUG',
        'Mon Re — Tosiba, Sajeeb Bhuiyan & Adib',
        'Music Video',
        THUMBS.justOsthirHalo,
      ),
      makeVideo(
        '1KWqf0lyjtO9zFHtg-wR3kKF7YMWgvn6M',
        'Shomane-Shoman — Sathi Khan & Nirmal Dash',
        'Music Video',
        THUMBS.anarkoli,
      ),
      makeVideo(
        '1LIiDtnTFdWay7rzwV2NYODcdLGXi53Bo',
        'Tumi-CheyeChile — Raqibul Islam Emon',
        'Music Video',
        THUMBS.anarkoli,
      ),
      makeVideo(
        '1BUfE27mrVz5KnJU9dhp87rVUJsLnUOj1',
        'Anarkoli Teaser Promo 1',
        'Television Work',
        THUMBS.anarkoli,
        THUMBS.anarkoli,
      ),
      makeVideo(
        '1r8aZNpmFSsO2gbRo9fO5xbAH_RlFwZXE',
        'Anarkoli Teaser Promo 2',
        'Television Work',
        THUMBS.anarkoli,
      ),
      makeVideo(
        '1Q5c3dSH5Mws-L7san9mAcKz6mhfa2CEg',
        'Anarkoli Teaser Promo 3',
        'Television Work',
        THUMBS.anarkoli,
      ),
    ],
  },
  {
    number: '03',
    name: 'YouTube, Reels & Interiors',
    category: 'Creator & Digital',
    summary:
      'High-retention YouTube long-form documentaries, snappy talking-head edits, influencer reels, and architectural interior showcases.',
    deliverables: ['YouTube Retention', 'Talking Head & Shorts', 'Influencer Reels'],
    folderUrl:
      'https://drive.google.com/drive/folders/1Vt-la9CjPdUbXBOH2eNyvHRblTryktWQ',
    col1Top: THUMBS.talkingHeadCollage,
    col1TopFallback: THUMBS.talkingHeadCollage,
    col1TopVideoId: '1X_vx-vldHlMTjeaoxmKsRevxtUw5l9IM',
    col1Bottom: THUMBS.edubaseYt,
    col1BottomFallback: THUMBS.edubaseYt,
    col1BottomVideoId: '19SMi9KTXJ4iNJ5rrCxqAa524rqOOhjiK',
    col2Tall: THUMBS.nusraatSlice,
    col2TallFallback: THUMBS.nusraatSlice,
    col2TallVideoId: '1qkoe4WAaB1qzz_lWxCmnEBtBv_VSFmqw',
    videos: [
      makeVideo(
        '19SMi9KTXJ4iNJ5rrCxqAa524rqOOhjiK',
        'Longform Edubase Promotion 1',
        'Long-Form YouTube',
        THUMBS.edubaseYt,
        THUMBS.edubaseYt,
      ),
      makeVideo(
        '1nw55nrf02rWW089zFcxtcmg2L-P2sb88',
        'Longform Edubase Promotion 2',
        'Long-Form YouTube',
        THUMBS.edubaseYt,
      ),
      makeVideo(
        '1X_vx-vldHlMTjeaoxmKsRevxtUw5l9IM',
        'Talking Head Retention Edit 01',
        'Talking Head',
        THUMBS.talkingHeadCollage,
        THUMBS.talkingHeadCollage,
      ),
      makeVideo(
        '1EwzurhTWCbGE7EB2qRxXP8b3lGpZzqup',
        'Titlark Petwell Center Commercial',
        'Brand Commercial',
        THUMBS.edubaseYt,
      ),
      makeVideo(
        '1qkoe4WAaB1qzz_lWxCmnEBtBv_VSFmqw',
        'Photography Video Shoot — Nusraat Faria',
        'Influencer Visual',
        THUMBS.nusraatSlice,
        THUMBS.nusraatSlice,
      ),
      makeVideo(
        '1gLWa7xPHkShWTtacy_JmjWtMKHeS0y5b',
        'Photography Video Shoot — Rukaiya Jahan Chamak',
        'Influencer Visual',
        THUMBS.nusraatSlice,
      ),
      makeVideo(
        '1ZHQEhe0MtlZMZCCsmyTahobYaS5UD4Z-',
        'Interior Visuals Showcase',
        'Interior Film',
        THUMBS.reelsInteriors,
        THUMBS.reelsInteriors,
      ),
    ],
  },
];
