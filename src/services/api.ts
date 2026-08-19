export interface Question {
  id: number;
  kategori: 'Kategori A' | 'Kategori B' | 'Kategori C';
  soal: string;
  opsi: string[];
  jawaban: number;
  pembahasan: string;
}

export interface ExamPackage {
  id: string;
  name: string;
  description: string;
  totalSoal: number;
  durasiMenit: number;
  passingGrade: string;
  level: string;
  levelColor: 'blue' | 'green' | 'purple' | 'yellow' | 'red';
  popular?: boolean;
  icon: string;
}

export interface ExamResult {
  sessionId: string;
  packageName: string;
  completedAt: string;
  totalScore: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  categoryScores: {
    kategoriA: { score: number; max: number; passing: number; passed: boolean };
    kategoriB: { score: number; max: number; passing: number; passed: boolean };
    kategoriC: { score: number; max: number; passing: number; passed: boolean };
  };
  userAnswers: (number | null)[];
}

export const MOCK_QUESTIONS: Question[] = [
  {
    id: 1,
    kategori: "Kategori A",
    soal: "Pancasila sebagai pandangan hidup bangsa mengandung makna bahwa nilai-nilai Pancasila menjadi pedoman dalam kehidupan sehari-hari. Hal ini merupakan fungsi Pancasila sebagai...",
    opsi: [
      "Dasar negara dalam penyelenggaraan pemerintahan",
      "Pandangan hidup dan kepribadian bangsa",
      "Sumber dari segala sumber hukum negara",
      "Cita-cita dan tujuan bangsa Indonesia",
    ],
    jawaban: 1,
    pembahasan: "Fungsi Pancasila sebagai pandangan hidup bangsa berarti nilai-nilai yang terkandung di dalamnya menjadi pedoman dan pegangan hidup setiap warga negara Indonesia dalam bermasyarakat, berbangsa, dan bernegara."
  },
  {
    id: 2,
    kategori: "Kategori A",
    soal: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 terdiri dari Pembukaan dan Batang Tubuh. Berapa jumlah pasal dalam Batang Tubuh UUD 1945 setelah amandemen?",
    opsi: ["37 pasal", "49 pasal", "73 pasal", "16 pasal"],
    jawaban: 2,
    pembahasan: "Setelah melalui empat kali amandemen (1999-2002), Batang Tubuh UUD 1945 terdiri dari 21 Bab, 73 Pasal, 170 Ayat, 3 Pasal Aturan Peralihan, dan 2 Pasal Aturan Tambahan."
  },
  {
    id: 3,
    kategori: "Kategori A",
    soal: "Asas kewarganegaraan yang menentukan kewarganegaraan seseorang berdasarkan keturunan dan bukan berdasarkan negara tempat kelahiran disebut...",
    opsi: ["Ius Soli", "Ius Sanguinis", "Apatride", "Bipatride"],
    jawaban: 1,
    pembahasan: "Ius Sanguinis adalah asas keturunan yang menentukan kewarganegaraan seseorang berdasarkan kewarganegaraan orang tuanya."
  },
  {
    id: 4,
    kategori: "Kategori B",
    soal: "Jika 3x + 7 = 22, maka nilai dari 2x - 3 adalah...",
    opsi: ["5", "7", "9", "11"],
    jawaban: 1,
    pembahasan: "3x + 7 = 22 → 3x = 15 → x = 5. Maka nilai 2x - 3 = 2(5) - 3 = 7."
  },
  {
    id: 5,
    kategori: "Kategori B",
    soal: "Sebuah kendaraan melaju dengan kecepatan rata-rata 60 km/jam selama 2,5 jam. Berapakah jarak total yang berhasil ditempuh?",
    opsi: ["120 km", "140 km", "150 km", "180 km"],
    jawaban: 2,
    pembahasan: "Jarak = Kecepatan × Waktu = 60 km/jam × 2.5 jam = 150 km."
  },
  {
    id: 6,
    kategori: "Kategori B",
    soal: "Deret angka berikut: 2, 4, 8, 16, 32, ... Berapakah angka selanjutnya?",
    opsi: ["48", "60", "64", "128"],
    jawaban: 2,
    pembahasan: "Pola deret angka adalah perkalian 2 secara konsekutif: 32 × 2 = 64."
  },
  {
    id: 7,
    kategori: "Kategori B",
    soal: "Semua ilmuwan adalah peneliti. Sebagian peneliti adalah dosen. Kesimpulan yang paling tepat adalah...",
    opsi: [
      "Semua ilmuwan adalah dosen",
      "Sebagian ilmuwan mungkin adalah dosen",
      "Semua dosen adalah ilmuwan",
      "Tidak ada dosen yang menjadi peneliti"
    ],
    jawaban: 1,
    pembahasan: "Karena ilmuwan adalah bagian dari peneliti, dan sebagian peneliti adalah dosen, maka sebagian ilmuwan mungkin adalah dosen."
  },
  {
    id: 8,
    kategori: "Kategori C",
    soal: "Saat bekerja dalam tim, rekan kerja Anda mengalami kendala teknis yang menghambat penyelesaian tugas bersama. Sikap Anda adalah...",
    opsi: [
      "Melaporkan kesalahan rekan tersebut langsung kepada atasan",
      "Membantu rekan kerja tersebut menyelesaikan kendala secara bergotong-royong",
      "Mengabaikannya karena itu adalah tanggung jawab pribadinya",
      "Mengerjakan bagian tugas saya sendiri dan membiarkannya"
    ],
    jawaban: 1,
    pembahasan: "Sikap kolaboratif dan orientasi kerja tim adalah saling membantu memecahkan kendala demi tercapainya target bersama."
  },
  {
    id: 9,
    kategori: "Kategori C",
    soal: "Anda ditugaskan memimpin proyek dengan tenggat waktu yang sangat ketat dan sumber daya terbatas. Tindakan pertama Anda adalah...",
    opsi: [
      "Mengeluh kepada manajemen atas terbatasnya sumber daya",
      "Membuat perencanaan prioritas kerja dan membagi tugas tim secara efisien",
      "Menunda pekerjaan sampai diberikan tambahan anggota tim",
      "Mengerjakan seluruh tugas sendiri tanpa melibatkan tim"
    ],
    jawaban: 1,
    pembahasan: "Seorang pemimpin yang efektif melakukan perencanaan prioritas dan alokasi efisiensi tugas saat menghadapi keterbatasan."
  },
  {
    id: 10,
    kategori: "Kategori C",
    soal: "Bagaimana sikap Anda ketika menerima masukan atau kritik konstruktif terkait hasil kerja Anda dari rekan sejawat?",
    opsi: [
      "Marah dan membela diri karena merasa pekerjaan sudah sempurna",
      "Menerima masukan dengan terbuka dan menggunakannya untuk perbaikan",
      "Pura-pura mendengarkan namun mengabaikan masukan tersebut",
      "Membalas dengan memberikan kritik balik kepada rekan tersebut"
    ],
    jawaban: 1,
    pembahasan: "Integritas dan profesionalisme ditunjukkan dengan sikap terbuka terhadap feedback demi perbaikan berkelanjutan."
  }
];

export const ApiService = {
  async getQuestions(packageId?: string): Promise<Question[]> {
    await new Promise(resolve => setTimeout(resolve, 100));
    return MOCK_QUESTIONS;
  },

  async submitExam(payload: {
    packageId: string;
    answers: (number | null)[];
    questions: Question[];
  }): Promise<ExamResult> {
    const { answers, questions } = payload;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    let scoreA = 0, scoreB = 0, scoreC = 0;

    questions.forEach((q, idx) => {
      const userAns = answers[idx];
      if (userAns === null || userAns === undefined) {
        skipped++;
      } else if (userAns === q.jawaban) {
        correct++;
        if (q.kategori === 'Kategori A') scoreA += 35;
        if (q.kategori === 'Kategori B') scoreB += 25;
        if (q.kategori === 'Kategori C') scoreC += 45;
      } else {
        wrong++;
      }
    });

    const totalScore = scoreA + scoreB + scoreC;

    const result: ExamResult = {
      sessionId: `SESSION-${Date.now()}`,
      packageName: 'Simulasi Ujian Komprehensif',
      completedAt: new Date().toLocaleString('id-ID'),
      totalScore,
      correctCount: correct,
      wrongCount: wrong,
      skippedCount: skipped,
      categoryScores: {
        kategoriA: { score: scoreA, max: 100, passing: 65, passed: scoreA >= 65 },
        kategoriB: { score: scoreB, max: 100, passing: 80, passed: scoreB >= 80 },
        kategoriC: { score: scoreC, max: 225, passing: 166, passed: scoreC >= 166 },
      },
      userAnswers: answers
    };

    return result;
  }
};
