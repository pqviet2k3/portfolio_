export type PortfolioLocale = 'en' | 'vi';

type LocalizedText = Record<PortfolioLocale, string>;

type LocalizedList = Record<PortfolioLocale, readonly string[]>;

export type SkillGroup = {
  title: LocalizedText;
  skills: readonly string[];
};

export type WorkExperience = {
  company: string;
  period: LocalizedText;
  project: LocalizedText;
  achievements: LocalizedList;
};

export type Education = {
  institution: string;
  degree: LocalizedText;
  detail: LocalizedText;
};

export type Certification = {
  name: LocalizedText;
};

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: {
      en: 'Backend & Core',
      vi: 'Backend & Core',
    },
    skills: ['Java Core', 'Spring Boot', 'Spring Security', 'Spring Data JPA'],
  },
  {
    title: {
      en: 'Databases',
      vi: 'Cơ sở dữ liệu',
    },
    skills: ['PostgreSQL', 'MySQL', 'MSSQL', 'MongoDB', 'Redis'],
  },
  {
    title: {
      en: 'Message Brokers & Async',
      vi: 'Message Broker & Bất đồng bộ',
    },
    skills: ['Kafka'],
  },
  {
    title: {
      en: 'DevOps & Infra',
      vi: 'DevOps & Hạ tầng',
    },
    skills: ['Docker', 'CI/CD', 'AWS (S3, EC2, SES)', 'Nginx'],
  },
] as const;

export const WORK_EXPERIENCES: readonly WorkExperience[] = [
  {
    company: 'Wiinvent Company',
    period: {
      en: 'Apr 2025 - Current',
      vi: 'Tháng 4/2025 - Hiện tại',
    },
    project: {
      en: 'Infigate (Hybrid e-commerce platform)',
      vi: 'Infigate (Nền tảng thương mại điện tử hybrid)',
    },
    achievements: {
      en: [
        'Architected RESTful APIs for core e-commerce modules with clean separation of concerns.',
        'Implemented asynchronous workflows via Kafka with fault-tolerance patterns for order processing.',
        'Optimized flash-sale performance using Redis Distributed Lock, reducing latency from 120ms to 15ms.',
        'Designed multi-layer caching strategies to improve throughput under high concurrent traffic.',
      ],
      vi: [
        'Thiết kế RESTful API cho các module thương mại điện tử cốt lõi với kiến trúc tách biệt rõ ràng.',
        'Triển khai luồng bất đồng bộ qua Kafka kèm fault-tolerance cho xử lý đơn hàng.',
        'Tối ưu hiệu năng flash-sale bằng Redis Distributed Lock, giảm độ trễ từ 120ms xuống 15ms.',
        'Thiết kế chiến lược multi-layer caching để tăng throughput khi có lưu lượng truy cập cao.',
      ],
    },
  },
  {
    company: '8Seneca Company',
    period: {
      en: 'Apr 2024 - Dec 2024',
      vi: 'Tháng 4/2024 - Tháng 12/2024',
    },
    project: {
      en: 'Assesco (Slovakia utility infrastructure)',
      vi: 'Assesco (Hạ tầng tiện ích Slovakia)',
    },
    achievements: {
      en: [
        'Maintained and enhanced a large-scale mapping system for utility infrastructure management.',
        'Acted as Team Leader for intern developers, guiding code reviews and delivery milestones.',
        'Resolved complex production bugs affecting data synchronization and reporting pipelines.',
      ],
      vi: [
        'Bảo trì và nâng cấp hệ thống mapping quy mô lớn cho quản lý hạ tầng tiện ích.',
        'Đảm nhiệm Team Leader cho thực tập sinh, hướng dẫn code review và tiến độ giao hàng.',
        'Xử lý các lỗi production phức tạp ảnh hưởng đến đồng bộ dữ liệu và pipeline báo cáo.',
      ],
    },
  },
] as const;

export const EDUCATION: Education = {
  institution: 'FPT University',
  degree: {
    en: 'Bachelor in Information Technology',
    vi: 'Cử nhân Công nghệ Thông tin',
  },
  detail: {
    en: 'GPA: 3.0/4.0',
    vi: 'GPA: 3.0/4.0',
  },
};

export const CERTIFICATIONS: readonly Certification[] = [
  {
    name: {
      en: 'Computer Communications (Coursera)',
      vi: 'Computer Communications (Coursera)',
    },
  },
  {
    name: {
      en: 'Software Development Life Cycle (Coursera)',
      vi: 'Software Development Life Cycle (Coursera)',
    },
  },
  {
    name: {
      en: 'CertNexus Ethical Emerging Technologist',
      vi: 'CertNexus Ethical Emerging Technologist',
    },
  },
] as const;

export const CV_DOWNLOAD_PATH = '/QuocVietPham_JavaBackendDeveloper.pdf';
