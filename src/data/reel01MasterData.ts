/**
 * Dual-Locale Data & Word-Anchored Timeline for Instagram Pinned Reel #01 —
 * "The Master Capabilities Reveal" (`src/data/reel01MasterData.ts`).
 *
 * Strategy:
 * - Pinned Video #01 showcases all 4 real-world symbiotic capabilities of Xuna upfront
 *   (Multi-device control via XTP v1, Physical GPIO0/GPIO14 R2 security approval & build watchdogs,
 *   Workspace Time-Travel Capsule & Private RAG expert, and 10-Trait Living Evolution),
 *   then invites viewers to follow the Build Log Series from Episode 02 onward.
 * - Preserves `Reel01TwinExperiment` intact for Episode 02.
 */
import type { SfxAssetId } from "../schemas/episode.schema";
import type { ReelCapabilityCopy, ReelLocale, ReelSfxCue, ReelWordItem } from "./reel01Data";
import {
  REEL01_MASTER_VOICE_WORDS_EN,
  REEL01_MASTER_VOICE_WORDS_VI,
} from "./reel01MasterVoiceData";

export interface ReelMasterNodeSpec {
  code: string;
  title: string;
  status: string;
  metricLabel: string;
  metricValue: string;
  accent: "lime" | "orange" | "lilac";
}

export interface ReelMasterLocalePack {
  locale: ReelLocale;
  audioFile: string;
  headerBrand: string;
  beat1: {
    tagHook: string;
    tagReveal: string;
    rejectBadge: string;
    headlineHook: string;
    headlineReveal: string;
    subheadHook: string;
    subheadReveal: string;
    boardTitle: string;
    boardSpec: string;
    boardStatusHook: string;
    boardStatusReveal: string;
    nodes: [ReelMasterNodeSpec, ReelMasterNodeSpec, ReelMasterNodeSpec];
  };
  beat2: {
    kicker: string;
    headline: string;
    subhead: string;
    actions: [
      { code: string; label: string; target: string },
      { code: string; label: string; target: string },
      { code: string; label: string; target: string },
    ];
    promptBadge: string;
    promptTitle: string;
    promptCommand: string;
    btnApprove: string;
    btnReject: string;
    approvedStatus: string;
  };
  beat3: {
    kicker: string;
    headline: string;
    capabilities: [
      ReelCapabilityCopy,
      ReelCapabilityCopy,
      ReelCapabilityCopy,
      ReelCapabilityCopy,
    ];
  };
  beat4: {
    kicker: string;
    headline: string;
    subhead: string;
    specs: [
      { k: string; v: string },
      { k: string; v: string },
      { k: string; v: string },
    ];
  };
  beat5: {
    kicker: string;
    headline: string;
    subhead: string;
    pillars: [
      { num: string; tag: string; title: string },
      { num: string; tag: string; title: string },
      { num: string; tag: string; title: string },
      { num: string; tag: string; title: string },
    ];
    ctaText: string;
  };
  fallbackWords: ReelWordItem[];
}

export const REEL01_MASTER_FPS = 60;
export const REEL01_MASTER_DURATION_SEC = 38;
export const REEL01_MASTER_DURATION_FRAMES =
  REEL01_MASTER_DURATION_SEC * REEL01_MASTER_FPS; // 2280 frames

/**
 * 5 Brisk Beats matching the 1.16x neural voiceover (`scripts/generate-reel01-master-tts.py`):
 * - Beat 1: 0.0s .. 7.4s   (frames 0..443, 444f)   — Hook: Not a desk toy -> Living AI Organism & Hub
 * - Beat 2: 7.4s .. 14.8s  (frames 444..887, 444f)  — PC Wake + Phone Beam + Physical GPIO0/GPIO14 R2 Key
 * - Beat 3: 14.8s .. 25.6s (frames 888..1535, 648f) — 4 Daily Symbiotic Superpowers
 * - Beat 4: 25.6s .. 34.0s (frames 1536..2039, 504f)— Isometric Hardware Architecture (ESP32-S3 + C++11 + NVS)
 * - Beat 5: 34.0s .. 38.0s (frames 2040..2279, 240f)— Series Build Log CTA & Seamless Loop
 */
export const REEL01_MASTER_BEATS = {
  beat1: { startFrame: 0, durationInFrames: 444 },
  beat2: { startFrame: 444, durationInFrames: 444 },
  beat3: { startFrame: 888, durationInFrames: 648 },
  beat4: { startFrame: 1536, durationInFrames: 504 },
  beat5: { startFrame: 2040, durationInFrames: 240 },
} as const;

export const REEL01_MASTER_SFX_CUES: ReelSfxCue[] = [
  { id: "m-b1-reveal", atMs: 2650, sfx: "hatch_chime", volume: 0.48 },
  { id: "m-b1-bridge", atMs: 4800, sfx: "ble_pulse_chime", volume: 0.45 },
  { id: "m-b2-wake", atMs: 8300, sfx: "chamber_latch_unlock", volume: 0.45 },
  { id: "m-b2-gpio0", atMs: 12100, sfx: "gpio_tactile_click", volume: 0.52 },
  { id: "m-b3-cap1", atMs: 15250, sfx: "mechanical_gear_tick", volume: 0.45 },
  { id: "m-b3-cap2", atMs: 17900, sfx: "chamber_latch_unlock", volume: 0.45 },
  { id: "m-b3-cap3", atMs: 20800, sfx: "evidence_drop", volume: 0.45 },
  { id: "m-b3-cap4", atMs: 23100, sfx: "ble_pulse_chime", volume: 0.45 },
  { id: "m-b4-explode", atMs: 26800, sfx: "chamber_latch_unlock", volume: 0.5 },
  { id: "m-b4-nvs", atMs: 30200, sfx: "gpio_tactile_click", volume: 0.45 },
  { id: "m-b5-cta", atMs: 34350, sfx: "hatch_chime", volume: 0.5 },
];

export const REEL01_MASTER_PACKS: Record<ReelLocale, ReelMasterLocalePack> = {
  vi: {
    locale: "vi",
    audioFile: "audio/voiceover/reel01-master-vi.mp3",
    headerBrand: "Xuna · TẬP MỞ MÀN 01",
    beat1: {
      tagHook: "KÍCH THƯỚC 2 NGÓN TAY",
      tagReveal: "SINH VẬT AI CỘNG SINH",
      rejectBadge: "Không chỉ là món đồ chơi để bàn",
      headlineHook: "Nhỏ bằng hai ngón tay trên bàn.",
      headlineReveal: "Đây là Xuna: Sinh vật AI kết nối mọi thiết bị.",
      subheadHook: "Thoạt nhìn chỉ như một chiếc bo mạch màn hình màu nhỏ nhắn.",
      subheadReveal: "Thực chất là trung tâm chỉ huy sống động nối liền máy tính, điện thoại và không gian làm việc.",
      boardTitle: "TRUNG TÂM Xuna · LILYGO T-Display-S3",
      boardSpec: "ESP32-S3 · XTP v1",
      boardStatusHook: "Đang thức dậy trên bàn",
      boardStatusReveal: "Đã kết nối 3 thiết bị",
      nodes: [
        {
          code: "01 · PC",
          title: "MÁY TÍNH LÀM VIỆC",
          status: "Đánh thức · Mở dự án",
          metricLabel: "Cầu nối XTP v1",
          metricValue: "98%",
          accent: "lime",
        },
        {
          code: "02 · DI ĐỘNG",
          title: "ĐIỆN THOẠI CÁ NHÂN",
          status: "Bắn tài liệu tức thì",
          metricLabel: "Đồng bộ nội bộ",
          metricValue: "96%",
          accent: "orange",
        },
        {
          code: "03 · BÀN LÀM VIỆC",
          title: "KHÔNG GIAN & ĐÈN",
          status: "Đổi màu theo tâm trạng",
          metricLabel: "Cộng sinh",
          metricValue: "94%",
          accent: "lilac",
        },
      ],
    },
    beat2: {
      kicker: "ĐIỀU KHIỂN & KHOÁ CỨNG VẬT LÝ",
      headline: "Đánh thức PC. Duyệt lệnh AI bằng nút bấm thật.",
      subhead: "Mọi thao tác nhạy cảm của AI đều phải chờ bạn bấm nút vật lý trên Xuna mới được phép chạy.",
      actions: [
        { code: "LỆNH 01", label: "Đánh thức máy tính từ xa", target: "PC · ĐÃ BẬT" },
        { code: "LỆNH 02", label: "Mở sẵn dự án đang làm", target: "C++11 · SẴN SÀNG" },
        { code: "LỆNH 03", label: "Bắn tài liệu sang điện thoại", target: "ĐÃ GỬI TỨC THÌ" },
      ],
      promptBadge: "CẢNH BÁO BẢO MẬT · CẤP R2",
      promptTitle: "AI xin phép triển khai bản cập nhật lên máy chủ",
      promptCommand: "Xác nhận chạy thao tác quan trọng trên PC?",
      btnApprove: "GPIO0 · CHO PHÉP",
      btnReject: "GPIO14 · TỪ CHỐI",
      approvedStatus: "ĐÃ XÁC THỰC VẬT LÝ QUA NÚT GPIO0",
    },
    beat3: {
      kicker: "4 SIÊU NĂNG LỰC CỘNG SINH",
      headline: "Trợ lý phần cứng sống cùng bạn suốt ngày dài",
      capabilities: [
        {
          step: "01",
          badge: "CANH VIỆC PC",
          title: "Tự canh tiến trình trên máy tính",
          desc: "Theo dõi quá trình biên dịch hoặc tác vụ nặng và gọi báo ngay khi hoàn tất.",
          row: 2,
          highlightAtSec: 0.2,
        },
        {
          step: "02",
          badge: "ĐÓNG BĂNG PHIÊN",
          title: "Đóng băng không gian làm việc cuối ngày",
          desc: "Lưu trọn vẹn cửa sổ và tiến độ tối nay để sáng mai khôi phục chỉ với một chạm.",
          row: 3,
          highlightAtSec: 2.7,
        },
        {
          step: "03",
          badge: "TRI THỨC RAG",
          title: "Học tài liệu chuyên môn riêng của bạn",
          desc: "Đọc hiểu tài liệu nội bộ để trả lời bằng giọng nói trên bàn và gửi tóm tắt qua điện thoại.",
          row: 0,
          highlightAtSec: 5.5,
        },
        {
          step: "04",
          badge: "10 NÉT TÍNH CÁCH",
          title: "Tiến hoá 10 nét tính cách thật mỗi ngày",
          desc: "Nhớ lịch làm việc 48 khung giờ và hình thành khí chất riêng theo cách bạn gắn bó.",
          row: 1,
          highlightAtSec: 8.1,
        },
      ],
    },
    beat4: {
      kicker: "KIẾN TRÚC PHẦN CỨNG ĐỘC LẬP",
      headline: "Chạy độc lập trên chip. Bảo mật tuyệt đối.",
      subhead: "Trái tim C++11 vận hành trực tiếp trên vi điều khiển cùng bộ nhớ kép chống mất dữ liệu.",
      specs: [
        { k: "VI XỬ LÝ", v: "ESP32-S3" },
        { k: "LÕI HỆ THỐNG", v: "C++11 · XTP v1" },
        { k: "BỘ NHỚ KÉP", v: "Flash NVS · CRC32" },
      ],
    },
    beat5: {
      kicker: "NHẬT KÝ CHẾ TẠO TỪ CON SỐ 0",
      headline: "Làm sao mình tự chế tạo Xuna từ con số 0?",
      subhead: "Từ thiết kế phần cứng, lập trình linh hồn đến cầu nối đa thiết bị — tất cả có trong chuỗi tiếp theo.",
      pillars: [
        { num: "01", tag: "XTP v1", title: "Điều khiển PC, Điện thoại & Bàn làm việc" },
        { num: "02", tag: "GPIO0 / GPIO14", title: "Khoá cứng duyệt lệnh AI & Canh việc" },
        { num: "03", tag: "RAG · PHIÊN", title: "Đóng băng phiên làm việc & Học tài liệu" },
        { num: "04", tag: "10 TÍNH CÁCH", title: "Nhớ lịch 48 khung giờ & Tiến hoá thật" },
      ],
      ctaText: "THEO DÕI NHẬT KÝ CHẾ TẠO Xuna TỪ TẬP TIẾP THEO",
    },
    fallbackWords: REEL01_MASTER_VOICE_WORDS_VI,
  },

  en: {
    locale: "en",
    audioFile: "audio/voiceover/reel01-master-en.mp3",
    headerBrand: "Xuna · MASTER REVEAL 01",
    beat1: {
      tagHook: "TWO-FINGER HARDWARE",
      tagReveal: "SYMBIOTIC AI ORGANISM",
      rejectBadge: "Not just a passive desk toy",
      headlineHook: "Two fingers wide on your desk.",
      headlineReveal: "Meet Xuna: The living AI hub for all your devices.",
      subheadHook: "At first glance, it looks like a tiny bare-metal display board.",
      subheadReveal: "In reality, it connects and orchestrates your PC, phone, and smart workspace.",
      boardTitle: "Xuna CORE · LILYGO T-Display-S3",
      boardSpec: "ESP32-S3 · XTP v1",
      boardStatusHook: "Waking up on desk",
      boardStatusReveal: "3 workspace nodes linked",
      nodes: [
        {
          code: "01 · PC",
          title: "WORKSTATION PC",
          status: "Wake-on-LAN · Open IDE",
          metricLabel: "XTP v1 Bridge",
          metricValue: "98%",
          accent: "lime",
        },
        {
          code: "02 · PHONE",
          title: "MOBILE COMPANION",
          status: "Instant LAN file beam",
          metricLabel: "P2P Sync",
          metricValue: "96%",
          accent: "orange",
        },
        {
          code: "03 · DESK",
          title: "AMBIENT WORKSPACE",
          status: "Mood lighting & focus",
          metricLabel: "Symbiosis",
          metricValue: "94%",
          accent: "lilac",
        },
      ],
    },
    beat2: {
      kicker: "DEVICE CONTROL & HARDWARE KEY",
      headline: "Wake your PC. Approve AI actions with real buttons.",
      subhead: "High-risk AI commands freeze until you physically press GPIO0 or GPIO14 on Xuna.",
      actions: [
        { code: "ACT 01", label: "Wake workstation PC remotely", target: "PC · ONLINE" },
        { code: "ACT 02", label: "Launch active code workspace", target: "C++11 · READY" },
        { code: "ACT 03", label: "Beam links & notes to phone", target: "SENT VIA LAN" },
      ],
      promptBadge: "SECURITY GATE · TIER R2",
      promptTitle: "AI Agent requests production deployment",
      promptCommand: "Authorize privileged execution on workstation?",
      btnApprove: "GPIO0 · APPROVE",
      btnReject: "GPIO14 · DENY",
      approvedStatus: "HARDWARE-VERIFIED VIA GPIO0 PRESS",
    },
    beat3: {
      kicker: "4 DAILY SYMBIOTIC SUPERPOWERS",
      headline: "A hardware companion that works and grows with you",
      capabilities: [
        {
          step: "01",
          badge: "TASK WATCHDOG",
          title: "Watches long computer tasks & builds",
          desc: "Monitors heavy compiles or server jobs on your PC and alerts you the moment they finish.",
          row: 2,
          highlightAtSec: 0.2,
        },
        {
          step: "02",
          badge: "TIME CAPSULE",
          title: "Freezes your workspace at night",
          desc: "Snapshots open apps, docs, and context so you can restore everything in one tap next morning.",
          row: 3,
          highlightAtSec: 2.7,
        },
        {
          step: "03",
          badge: "PRIVATE RAG",
          title: "Learns your private documents",
          desc: "Answers domain questions aloud on your desk and beams detailed Markdown notes to your phone.",
          row: 0,
          highlightAtSec: 5.5,
        },
        {
          step: "04",
          badge: "10 TRAITS",
          title: "Evolves 10 real personality traits",
          desc: "Learns your 48-slot schedule and develops genuine temperament as you work together.",
          row: 1,
          highlightAtSec: 8.1,
        },
      ],
    },
    beat4: {
      kicker: "BARE-METAL ARCHITECTURE",
      headline: "Local C++11 core. Permission-gated bridge.",
      subhead: "Runs natively on an ESP32-S3 with dual-bank NVS flash and strict hardware security.",
      specs: [
        { k: "PROCESSOR", v: "ESP32-S3" },
        { k: "CORE ENGINE", v: "C++11 · XTP v1" },
        { k: "DUAL FLASH", v: "NVS · CRC32" },
      ],
    },
    beat5: {
      kicker: "THE BUILD LOG SERIES",
      headline: "How did I build Xuna from scratch?",
      subhead: "From bare-metal firmware and artificial life to the multi-device bridge — follow the series!",
      pillars: [
        { num: "01", tag: "XTP v1", title: "PC, Phone & Smart Workspace Control" },
        { num: "02", tag: "GPIO0 / GPIO14", title: "Physical R2 Security Key & Watchdogs" },
        { num: "03", tag: "RAG · CAPSULE", title: "Workspace Time-Capsule & Private Docs" },
        { num: "04", tag: "10 TRAITS", title: "48-Slot Habit Memory & Living Soul" },
      ],
      ctaText: "FOLLOW THE Xuna BUILD LOG STARTING NEXT EPISODE",
    },
    fallbackWords: REEL01_MASTER_VOICE_WORDS_EN,
  },
};

