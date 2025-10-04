import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Alert, Image } from 'react-native';
import { InterstitialAd, TestIds, MobileAds } from 'react-native-google-mobile-ads';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface ArtistQuiz {
  artist: string;
  imageUrl: any;
  questions: QuizQuestion[];
}

const quizData: ArtistQuiz[] = [
  {
    artist: "뉴진스",
    imageUrl: require('./assets/뉴진스.png'),
    questions: [
      {
        id: 1,
        question: "뉴진스의 데뷔곡은?",
        options: ["Attention", "Hype Boy", "Cookie", "Ditto"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "뉴진스 멤버 수는?",
        options: ["4명", "5명", "6명", "7명"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "뉴진스의 리더는?",
        options: ["민지", "하니", "다니엘", "해린"],
        correctAnswer: 0
      },
      {
        id: 4,
        question: "뉴진스의 소속사는?",
        options: ["SM", "JYP", "ADOR", "HYBE"],
        correctAnswer: 2
      },
      {
        id: 5,
        question: "뉴진스의 팬클럽명은?",
        options: ["Bunnies", "NewJeans", "Tokkis", "Rabbits"],
        correctAnswer: 0
      },
      {
        id: 6,
        question: "뉴진스의 대표곡 'Cookie'는 어떤 음식과 관련된 곡인가?",
        options: ["초콜릿", "쿠키", "케이크", "아이스크림"],
        correctAnswer: 1
      },
      {
        id: 7,
        question: "뉴진스의 'Ditto'는 어떤 계절을 테마로 한 곡인가?",
        options: ["봄", "여름", "가을", "겨울"],
        correctAnswer: 3
      },
      {
        id: 8,
        question: "뉴진스의 멤버 중 막내는?",
        options: ["민지", "하니", "다니엘", "해린"],
        correctAnswer: 3
      }
    ]
  },
  {
    artist: "에스파",
    imageUrl: require('./assets/aespa.png'),
    questions: [
      {
        id: 1,
        question: "에스파의 데뷔곡은?",
        options: ["Black Mamba", "Next Level", "Savage", "Girls"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "에스파의 멤버 수는?",
        options: ["3명", "4명", "5명", "6명"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "에스파의 리더는?",
        options: ["카리나", "지젤", "윈터", "닝닝"],
        correctAnswer: 0
      },
      {
        id: 4,
        question: "에스파의 소속사는?",
        options: ["SM", "JYP", "YG", "HYBE"],
        correctAnswer: 0
      },
      {
        id: 5,
        question: "에스파의 팬클럽명은?",
        options: ["MY", "MY World", "æspa", "Sparks"],
        correctAnswer: 0
      },
      {
        id: 6,
        question: "에스파의 'Next Level'은 어떤 영화의 OST인가?",
        options: ["분노의 질주: 홉스 & 쇼", "블랙 위도우", "이터널스", "샹치와 텐 링즈의 전설"],
        correctAnswer: 0
      },
      {
        id: 7,
        question: "에스파의 세계관에서 'KWANGYA'는 무엇을 의미하는가?",
        options: ["가상세계", "현실세계", "과거세계", "미래세계"],
        correctAnswer: 0
      },
      {
        id: 8,
        question: "에스파의 멤버 중 가장 어린 멤버는?",
        options: ["카리나", "지젤", "윈터", "닝닝"],
        correctAnswer: 3
      }
    ]
  },
  {
    artist: "TWICE",
    imageUrl: require('./assets/트와이스.png'),
    questions: [
      {
        id: 1,
        question: "TWICE의 데뷔곡은?",
        options: ["Like OOH-AHH", "CHEER UP", "TT", "SIGNAL"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "TWICE의 멤버 수는?",
        options: ["7명", "8명", "9명", "10명"],
        correctAnswer: 2
      },
      {
        id: 3,
        question: "TWICE의 리더는?",
        options: ["나연", "정연", "모모", "사나"],
        correctAnswer: 1
      },
      {
        id: 4,
        question: "TWICE의 소속사는?",
        options: ["SM", "JYP", "YG", "HYBE"],
        correctAnswer: 1
      },
      {
        id: 5,
        question: "TWICE의 팬클럽명은?",
        options: ["ONCE", "TWICE", "Twiceland", "Twicetagram"],
        correctAnswer: 0
      },
      {
        id: 6,
        question: "TWICE의 'TT'에서 'TT'는 무엇을 의미하는가?",
        options: ["눈물", "춤", "사랑", "기쁨"],
        correctAnswer: 0
      },
      {
        id: 7,
        question: "TWICE의 'CHEER UP'에서 'SHA SHA SHA'는 누구의 파트인가?",
        options: ["나연", "사나", "다현", "채영"],
        correctAnswer: 1
      },
      {
        id: 8,
        question: "TWICE의 멤버 중 가장 어린 멤버는?",
        options: ["다현", "채영", "쯔위", "정연"],
        correctAnswer: 2
      }
    ]
  },
  {
    artist: "BLACKPINK",
    imageUrl: require('./assets/BLACKPINK.png'),
    questions: [
      {
        id: 1,
        question: "BLACKPINK의 데뷔곡은?",
        options: ["BOOMBAYAH", "WHISTLE", "PLAYING WITH FIRE", "STAY"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "BLACKPINK의 멤버 수는?",
        options: ["3명", "4명", "5명", "6명"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "BLACKPINK의 리더는?",
        options: ["제니", "지수", "로제", "리사"],
        correctAnswer: 1
      },
      {
        id: 4,
        question: "BLACKPINK의 소속사는?",
        options: ["SM", "JYP", "YG", "HYBE"],
        correctAnswer: 2
      },
      {
        id: 5,
        question: "BLACKPINK의 팬클럽명은?",
        options: ["BLINK", "PINK", "BLACK", "ROSE"],
        correctAnswer: 0
      },
      {
        id: 6,
        question: "BLACKPINK의 'DDU-DU DDU-DU'는 몇 개의 뮤직비디오 버전이 있는가?",
        options: ["1개", "2개", "3개", "4개"],
        correctAnswer: 1
      },
      {
        id: 7,
        question: "BLACKPINK의 멤버 중 래퍼는 몇 명인가?",
        options: ["1명", "2명", "3명", "4명"],
        correctAnswer: 2
      },
      {
        id: 8,
        question: "BLACKPINK의 'Kill This Love'는 어떤 악기를 주로 사용한 곡인가?",
        options: ["피아노", "트럼펫", "기타", "드럼"],
        correctAnswer: 1
      }
    ]
  },
  {
    artist: "아이유",
    imageUrl: require('./assets/아이유.png'),
    questions: [
      {
        id: 1,
        question: "아이유의 데뷔곡은?",
        options: ["미아", "마쉬멜로우", "좋은날", "나만 몰랐던 이야기"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "아이유의 데뷔년도는?",
        options: ["2007년", "2008년", "2009년", "2010년"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "아이유의 소속사는?",
        options: ["SM", "JYP", "EDAM", "HYBE"],
        correctAnswer: 2
      },
      {
        id: 4,
        question: "아이유의 팬클럽명은?",
        options: ["Uaena", "IU", "Irene", "아이유"],
        correctAnswer: 0
      },
      {
        id: 5,
        question: "아이유의 대표곡 '좋은날'은 몇 옥타브인가?",
        options: ["2옥타브", "3옥타브", "4옥타브", "5옥타브"],
        correctAnswer: 1
      },
      {
        id: 6,
        question: "아이유의 본명은?",
        options: ["이지은", "이지혜", "이지영", "이지현"],
        correctAnswer: 0
      },
      {
        id: 7,
        question: "아이유가 처음으로 1위를 한 곡은?",
        options: ["미아", "마쉬멜로우", "좋은날", "나만 몰랐던 이야기"],
        correctAnswer: 1
      },
      {
        id: 8,
        question: "아이유의 별명 중 하나인 '국민여동생'은 언제부터 붙은 별명인가?",
        options: ["데뷔 초", "좋은날 활동 시", "너랑 나 활동 시", "밤편지 활동 시"],
        correctAnswer: 1
      }
    ]
  },
  {
    artist: "방탄소년단",
    imageUrl: require('./assets/방탄.png'),
    questions: [
      {
        id: 1,
        question: "방탄소년단의 데뷔곡은?",
        options: ["No More Dream", "N.O", "We Are Bulletproof Pt.2", "상남자"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "방탄소년단의 멤버 수는?",
        options: ["6명", "7명", "8명", "9명"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "방탄소년단의 리더는?",
        options: ["RM", "진", "슈가", "제이홉"],
        correctAnswer: 0
      },
      {
        id: 4,
        question: "방탄소년단의 소속사는?",
        options: ["SM", "JYP", "YG", "HYBE"],
        correctAnswer: 3
      },
      {
        id: 5,
        question: "방탄소년단의 팬클럽명은?",
        options: ["ARMY", "BTS", "Bangtan", "Bulletproof"],
        correctAnswer: 0
      },
      {
        id: 6,
        question: "방탄소년단의 'Dynamite'는 어떤 장르의 곡인가?",
        options: ["힙합", "R&B", "디스코 팝", "발라드"],
        correctAnswer: 2
      },
      {
        id: 7,
        question: "방탄소년단의 'DNA'에서 'DNA'는 무엇을 의미하는가?",
        options: ["유전자", "사랑", "운명", "연결"],
        correctAnswer: 1
      },
      {
        id: 8,
        question: "방탄소년단의 멤버 중 가장 어린 멤버는?",
        options: ["정국", "지민", "뷔", "슈가"],
        correctAnswer: 0
      }
    ]
  }
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'main' | 'quiz' | 'result'>('main');
  const [selectedArtist, setSelectedArtist] = useState<ArtistQuiz | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [interstitialAd, setInterstitialAd] = useState<InterstitialAd | null>(null);

  // Mobile Ads 초기화 및 Interstitial 광고 설정
  useEffect(() => {
    const initializeAds = async () => {
      try {
        // Mobile Ads 초기화
        await MobileAds().initialize();
        
        // Interstitial 광고 생성
        const ad = InterstitialAd.createForAdRequest(TestIds.INTERSTITIAL);
        setInterstitialAd(ad);
        
        // 광고 로드
        ad.load();
      } catch (error) {
        console.log('광고 초기화 실패:', error);
      }
    };

    initializeAds();
    
    return () => {
      if (interstitialAd) {
        interstitialAd.removeAllListeners();
      }
    };
  }, []);

  const selectArtist = (artist: ArtistQuiz) => {
    setSelectedArtist(artist);
    setCurrentScreen('quiz');
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
  };

  const handleAnswer = (answerIndex: number) => {
    if (!selectedArtist) return;
    
    setSelectedAnswer(answerIndex);
    
    const isCorrect = answerIndex === selectedArtist.questions[currentQuestion].correctAnswer;
    
    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < selectedArtist.questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        // 퀴즈 완료 시 광고 표시
        showResultAd();
      }
    }, 1000);
  };

  const showResultAd = () => {
    if (interstitialAd) {
      try {
        interstitialAd.show();
        // 광고 표시 후 새로운 광고 로드
        const newAd = InterstitialAd.createForAdRequest(TestIds.INTERSTITIAL);
        newAd.load();
        setInterstitialAd(newAd);
        
        // 광고 표시 후 결과 화면으로 전환
        setTimeout(() => {
          setCurrentScreen('result');
        }, 2000);
      } catch (error) {
        console.log('광고 표시 실패:', error);
        // 광고 실패 시 바로 결과 화면으로
        setCurrentScreen('result');
      }
    } else {
      // 광고가 없으면 바로 결과 화면으로
      setCurrentScreen('result');
    }
  };

  const resetQuiz = () => {
    setCurrentScreen('main');
    setSelectedArtist(null);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
  };

  const getScoreMessage = () => {
    if (!selectedArtist) return "";
    const percentage = (score / selectedArtist.questions.length) * 100;
    if (percentage >= 90) return `완벽해요! ${selectedArtist.artist} 진짜 팬이시네요! 🎉`;
    if (percentage >= 70) return `좋아요! ${selectedArtist.artist}에 대해 잘 알고 있어요! 😊`;
    if (percentage >= 50) return `괜찮아요! ${selectedArtist.artist}에 대해 더 알아보세요! 📚`;
    return `아쉬워요... ${selectedArtist.artist}에 대해 더 공부해보세요! 💪`;
  };

  // 메인 화면 (가수 선택)
  if (currentScreen === 'main') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>🎵 K-POP 가수 퀴즈 🎵</Text>
        <Text style={styles.subtitle}>가수를 선택해주세요!</Text>
        
        <View style={styles.artistGrid}>
          {quizData.map((artist, index) => (
            <TouchableOpacity
              key={index}
              style={styles.artistButton}
              onPress={() => selectArtist(artist)}
            >
              <Image 
                source={artist.imageUrl} 
                style={styles.artistImage}
                resizeMode="cover"
              />
              <Text style={styles.artistName}>{artist.artist}</Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <StatusBar style="auto" />
      </View>
    );
  }

  // 결과 화면
  if (currentScreen === 'result') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>🎉 퀴즈 완료! 🎉</Text>
        <Text style={styles.scoreText}>
          점수: {score}/{selectedArtist?.questions.length}
        </Text>
        <Text style={styles.messageText}>{getScoreMessage()}</Text>
        <TouchableOpacity style={styles.button} onPress={resetQuiz}>
          <Text style={styles.buttonText}>메인으로 돌아가기</Text>
        </TouchableOpacity>
        <StatusBar style="auto" />
      </View>
    );
  }

  // 퀴즈 화면
  if (!selectedArtist) return null;
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{selectedArtist.artist} 퀴즈</Text>
      <Text style={styles.progressText}>
        {currentQuestion + 1} / {selectedArtist.questions.length}
      </Text>
      
      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>
          {selectedArtist.questions[currentQuestion].question}
        </Text>
      </View>

      <View style={styles.optionsContainer}>
        {selectedArtist.questions[currentQuestion].options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.optionButton,
              selectedAnswer === index && styles.selectedOption,
              selectedAnswer !== null && index === selectedArtist.questions[currentQuestion].correctAnswer && styles.correctOption,
              selectedAnswer !== null && selectedAnswer === index && index !== selectedArtist.questions[currentQuestion].correctAnswer && styles.wrongOption
            ]}
            onPress={() => handleAnswer(index)}
            disabled={selectedAnswer !== null}
          >
            <Text style={[
              styles.optionText,
              selectedAnswer === index && styles.selectedOptionText,
              selectedAnswer !== null && index === selectedArtist.questions[currentQuestion].correctAnswer && styles.correctOptionText,
              selectedAnswer !== null && selectedAnswer === index && index !== selectedArtist.questions[currentQuestion].correctAnswer && styles.wrongOptionText
            ]}>
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  artistGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    width: '100%',
  },
  artistButton: {
    backgroundColor: '#fff',
    padding: 20,
    margin: 10,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    alignItems: 'center',
    minWidth: '40%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  artistImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  artistName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  progressText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 30,
  },
  questionContainer: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
    width: '100%',
  },
  questionText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    lineHeight: 28,
  },
  optionsContainer: {
    width: '100%',
  },
  optionButton: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  selectedOption: {
    borderColor: '#007AFF',
    backgroundColor: '#E3F2FD',
  },
  correctOption: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E8',
  },
  wrongOption: {
    borderColor: '#F44336',
    backgroundColor: '#FFEBEE',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    fontWeight: '500',
  },
  selectedOptionText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  correctOptionText: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  wrongOptionText: {
    color: '#F44336',
    fontWeight: '600',
  },
  scoreText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  messageText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 26,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
