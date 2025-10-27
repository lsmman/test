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
        <title>테트리스</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <style>
            body {
                margin: 0;
                padding: 0;
                background: linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%);
                min-height: 100vh;
                font-family: 'Arial', sans-serif;
            }
            canvas {
                border: 3px solid #fff;
                box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                background: #000;
            }
            .game-card {
                background: rgba(255,255,255,0.95);
                backdrop-filter: blur(10px);
                border-radius: 15px;
                box-shadow: 0 8px 20px rgba(0,0,0,0.2);
            }
            .key-btn {
                width: 60px;
                height: 60px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 20px;
                font-weight: bold;
                border-radius: 8px;
                transition: all 0.2s;
            }
            .key-btn:active {
                transform: scale(0.95);
            }
            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }
            .game-over {
                animation: pulse 1s infinite;
            }
        </style>
    </head>
    <body>
        <div class="min-h-screen p-4 md:p-8">
            <div class="max-w-6xl mx-auto">
                <h1 class="text-4xl md:text-5xl font-bold text-white text-center mb-8">
                    <i class="fas fa-gamepad mr-3"></i>
                    테트리스
                </h1>
                
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <!-- 게임 보드 -->
                    <div class="lg:col-span-2">
                        <div class="flex justify-center">
                            <canvas id="tetris" width="300" height="600"></canvas>
                        </div>
                        
                        <!-- 모바일 컨트롤 -->
                        <div class="mt-6 flex justify-center lg:hidden">
                            <div class="game-card p-4">
                                <div class="grid grid-cols-3 gap-2">
                                    <div></div>
                                    <button id="rotateBtn" class="key-btn bg-purple-500 text-white hover:bg-purple-600">
                                        <i class="fas fa-redo"></i>
                                    </button>
                                    <div></div>
                                    <button id="leftBtn" class="key-btn bg-blue-500 text-white hover:bg-blue-600">
                                        <i class="fas fa-arrow-left"></i>
                                    </button>
                                    <button id="downBtn" class="key-btn bg-yellow-500 text-white hover:bg-yellow-600">
                                        <i class="fas fa-arrow-down"></i>
                                    </button>
                                    <button id="rightBtn" class="key-btn bg-blue-500 text-white hover:bg-blue-600">
                                        <i class="fas fa-arrow-right"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- 사이드 패널 -->
                    <div class="space-y-4">
                        <div class="game-card p-6">
                            <h2 class="text-2xl font-bold text-gray-800 mb-4">
                                <i class="fas fa-trophy text-yellow-500 mr-2"></i>
                                점수
                            </h2>
                            <div class="text-5xl font-bold text-purple-600 text-center mb-4" id="score">0</div>
                            <div class="text-sm text-gray-600 text-center">레벨: <span class="font-bold text-blue-600" id="level">1</span></div>
                        </div>
                        
                        <div class="game-card p-6">
                            <h3 class="text-xl font-bold text-gray-800 mb-3">
                                <i class="fas fa-cubes mr-2"></i>
                                다음 블록
                            </h3>
                            <canvas id="nextPiece" width="120" height="120" class="mx-auto bg-gray-900"></canvas>
                        </div>
                        
                        <div class="game-card p-6">
                            <h3 class="text-xl font-bold text-gray-800 mb-3">
                                <i class="fas fa-chart-line mr-2"></i>
                                통계
                            </h3>
                            <div class="space-y-2 text-sm">
                                <div class="flex justify-between">
                                    <span class="text-gray-600">제거한 줄:</span>
                                    <span class="font-bold text-purple-600" id="lines">0</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">최고 기록:</span>
                                    <span class="font-bold text-green-600" id="highScore">0</span>
                                </div>
                            </div>
                        </div>
                        
                        <button id="startBtn" class="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200 shadow-lg">
                            <i class="fas fa-play mr-2"></i>
                            시작
                        </button>
                        
                        <button id="pauseBtn" class="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200 shadow-lg" disabled>
                            <i class="fas fa-pause mr-2"></i>
                            일시정지
                        </button>
                        
                        <button id="resetBtn" class="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200 shadow-lg">
                            <i class="fas fa-redo mr-2"></i>
                            새 게임
                        </button>
                    </div>
                </div>
                
                <!-- 키보드 컨트롤 안내 -->
                <div class="game-card p-6 mt-8">
                    <h3 class="text-xl font-bold text-gray-800 mb-3">
                        <i class="fas fa-keyboard mr-2"></i>
                        조작 방법
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-5 gap-4 text-sm text-gray-700">
                        <div class="text-center">
                            <strong class="text-blue-600">← →</strong>
                            <div>좌우 이동</div>
                        </div>
                        <div class="text-center">
                            <strong class="text-yellow-600">↓</strong>
                            <div>빠르게 내리기</div>
                        </div>
                        <div class="text-center">
                            <strong class="text-purple-600">↑ / Space</strong>
                            <div>회전</div>
                        </div>
                        <div class="text-center">
                            <strong class="text-green-600">P</strong>
                            <div>일시정지</div>
                        </div>
                        <div class="text-center">
                            <strong class="text-red-600">R</strong>
                            <div>새 게임</div>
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
