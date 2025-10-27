import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Enable CORS for API routes
app.use('/api/*', cors())

// Serve static files
app.use('/static/*', serveStatic({ root: './public' }))

// Main page
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="ko">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>다트 게임</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <style>
            body {
                margin: 0;
                padding: 0;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                min-height: 100vh;
            }
            canvas {
                border: 3px solid #fff;
                border-radius: 50%;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                cursor: crosshair;
            }
            .score-card {
                background: rgba(255,255,255,0.95);
                backdrop-filter: blur(10px);
                border-radius: 15px;
                box-shadow: 0 8px 20px rgba(0,0,0,0.2);
            }
        </style>
    </head>
    <body>
        <div class="min-h-screen p-8">
            <div class="max-w-6xl mx-auto">
                <h1 class="text-5xl font-bold text-white text-center mb-8">
                    <i class="fas fa-bullseye mr-3"></i>
                    다트 게임
                </h1>
                
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <!-- 다트보드 -->
                    <div class="lg:col-span-2 flex justify-center items-center">
                        <canvas id="dartboard" width="500" height="500"></canvas>
                    </div>
                    
                    <!-- 점수판 -->
                    <div class="space-y-4">
                        <div class="score-card p-6">
                            <h2 class="text-2xl font-bold text-gray-800 mb-4">
                                <i class="fas fa-trophy text-yellow-500 mr-2"></i>
                                현재 점수
                            </h2>
                            <div class="text-5xl font-bold text-purple-600 text-center mb-4" id="currentScore">0</div>
                            <div class="text-sm text-gray-600 text-center">총 던진 횟수: <span id="throwCount">0</span></div>
                        </div>
                        
                        <div class="score-card p-6">
                            <h3 class="text-xl font-bold text-gray-800 mb-3">
                                <i class="fas fa-list mr-2"></i>
                                최근 기록
                            </h3>
                            <div id="recentScores" class="space-y-2 max-h-60 overflow-y-auto">
                                <p class="text-gray-500 text-center text-sm">아직 던진 다트가 없습니다</p>
                            </div>
                        </div>
                        
                        <div class="score-card p-6">
                            <h3 class="text-xl font-bold text-gray-800 mb-3">
                                <i class="fas fa-chart-bar mr-2"></i>
                                통계
                            </h3>
                            <div class="space-y-2 text-sm">
                                <div class="flex justify-between">
                                    <span class="text-gray-600">평균 점수:</span>
                                    <span class="font-bold text-purple-600" id="avgScore">0</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">최고 점수:</span>
                                    <span class="font-bold text-green-600" id="maxScore">0</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">불스아이:</span>
                                    <span class="font-bold text-red-600" id="bullseyeCount">0</span>
                                </div>
                            </div>
                        </div>
                        
                        <button id="resetBtn" class="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200 shadow-lg">
                            <i class="fas fa-redo mr-2"></i>
                            게임 초기화
                        </button>
                    </div>
                </div>
                
                <!-- 게임 설명 -->
                <div class="score-card p-6 mt-8">
                    <h3 class="text-xl font-bold text-gray-800 mb-3">
                        <i class="fas fa-info-circle mr-2"></i>
                        게임 방법
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-700">
                        <div>
                            <strong class="text-red-600">빨간 중앙 (불스아이):</strong> 50점
                        </div>
                        <div>
                            <strong class="text-green-600">초록 내부원:</strong> 25점
                        </div>
                        <div>
                            <strong class="text-blue-600">일반 구역:</strong> 해당 숫자 점수
                        </div>
                        <div>
                            <strong class="text-purple-600">더블 링 (외곽):</strong> 2배 점수
                        </div>
                        <div>
                            <strong class="text-orange-600">트리플 링 (중간):</strong> 3배 점수
                        </div>
                        <div>
                            <strong>보드 밖:</strong> 0점
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <script src="/static/app.js"></script>
    </body>
    </html>
  `)
})

export default app
