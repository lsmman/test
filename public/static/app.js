// 다트보드 게임 로직
class DartGame {
    constructor() {
        this.canvas = document.getElementById('dartboard');
        this.ctx = this.canvas.getContext('2d');
        this.centerX = this.canvas.width / 2;
        this.centerY = this.canvas.height / 2;
        this.radius = 240;
        
        // 다트보드 숫자 배열 (시계방향)
        this.numbers = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
        
        // 게임 상태
        this.totalScore = 0;
        this.throwCount = 0;
        this.scoreHistory = [];
        this.bullseyeCount = 0;
        
        this.init();
    }
    
    init() {
        this.drawDartboard();
        this.setupEventListeners();
    }
    
    drawDartboard() {
        const ctx = this.ctx;
        
        // 배경
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 각 구역 그리기
        const angleStep = (Math.PI * 2) / 20;
        
        for (let i = 0; i < 20; i++) {
            const startAngle = (i * angleStep) - Math.PI / 2 - angleStep / 2;
            const endAngle = startAngle + angleStep;
            const isEven = i % 2 === 0;
            
            // 더블 링 (외곽)
            this.drawSegment(startAngle, endAngle, this.radius * 0.95, this.radius * 0.75, 
                           isEven ? '#dc2626' : '#16a34a');
            
            // 일반 구역 1
            this.drawSegment(startAngle, endAngle, this.radius * 0.75, this.radius * 0.55, 
                           isEven ? '#fafafa' : '#171717');
            
            // 트리플 링 (중간)
            this.drawSegment(startAngle, endAngle, this.radius * 0.55, this.radius * 0.45, 
                           isEven ? '#dc2626' : '#16a34a');
            
            // 일반 구역 2
            this.drawSegment(startAngle, endAngle, this.radius * 0.45, this.radius * 0.15, 
                           isEven ? '#fafafa' : '#171717');
            
            // 숫자 그리기
            this.drawNumber(i, startAngle + angleStep / 2);
        }
        
        // 불스아이 (중앙)
        // 외부 불 (25점) - 초록색
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, this.radius * 0.15, 0, Math.PI * 2);
        ctx.fill();
        
        // 내부 불 (50점) - 빨간색
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, this.radius * 0.08, 0, Math.PI * 2);
        ctx.fill();
        
        // 테두리
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, this.radius, 0, Math.PI * 2);
        ctx.stroke();
    }
    
    drawSegment(startAngle, endAngle, outerRadius, innerRadius, color) {
        const ctx = this.ctx;
        
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, outerRadius, startAngle, endAngle);
        ctx.arc(this.centerX, this.centerY, innerRadius, endAngle, startAngle, true);
        ctx.closePath();
        ctx.fill();
        
        // 구역 경계선
        ctx.strokeStyle = '#666';
        ctx.lineWidth = 1;
        ctx.stroke();
    }
    
    drawNumber(index, angle) {
        const ctx = this.ctx;
        const number = this.numbers[index];
        const distance = this.radius * 1.08;
        
        const x = this.centerX + Math.cos(angle) * distance;
        const y = this.centerY + Math.sin(angle) * distance;
        
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 20px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(number, x, y);
    }
    
    setupEventListeners() {
        this.canvas.addEventListener('click', (e) => this.handleClick(e));
        document.getElementById('resetBtn').addEventListener('click', () => this.reset());
    }
    
    handleClick(event) {
        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        const score = this.calculateScore(x, y);
        this.updateGame(score, x, y);
    }
    
    calculateScore(x, y) {
        // 중심으로부터의 거리와 각도 계산
        const dx = x - this.centerX;
        const dy = y - this.centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // 보드 밖
        if (distance > this.radius) {
            return { score: 0, type: '보드 밖', color: '#666' };
        }
        
        // 불스아이
        if (distance <= this.radius * 0.08) {
            this.bullseyeCount++;
            return { score: 50, type: '불스아이!', color: '#dc2626' };
        }
        
        if (distance <= this.radius * 0.15) {
            return { score: 25, type: '불', color: '#16a34a' };
        }
        
        // 각도 계산 (0도 = 20)
        let angle = Math.atan2(dy, dx);
        angle = angle + Math.PI / 2; // 0도를 위쪽으로 조정
        if (angle < 0) angle += Math.PI * 2;
        
        const angleStep = (Math.PI * 2) / 20;
        const segmentIndex = Math.floor((angle + angleStep / 2) / angleStep) % 20;
        const baseScore = this.numbers[segmentIndex];
        
        // 더블 링 (외곽)
        if (distance > this.radius * 0.75 && distance <= this.radius * 0.95) {
            return { score: baseScore * 2, type: `더블 ${baseScore}`, color: '#a855f7' };
        }
        
        // 트리플 링 (중간)
        if (distance > this.radius * 0.45 && distance <= this.radius * 0.55) {
            return { score: baseScore * 3, type: `트리플 ${baseScore}`, color: '#f97316' };
        }
        
        // 일반 구역
        return { score: baseScore, type: `${baseScore}점`, color: '#3b82f6' };
    }
    
    updateGame(scoreData, x, y) {
        // 다트 표시
        this.drawDart(x, y, scoreData.color);
        
        // 점수 업데이트
        this.totalScore += scoreData.score;
        this.throwCount++;
        this.scoreHistory.unshift(scoreData);
        
        // UI 업데이트
        this.updateUI();
        
        // 애니메이션 효과
        this.showScoreAnimation(scoreData);
        
        // 1초 후 다트보드 다시 그리기
        setTimeout(() => this.drawDartboard(), 1000);
    }
    
    drawDart(x, y, color) {
        const ctx = this.ctx;
        
        // 다트 핀
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
    
    showScoreAnimation(scoreData) {
        const scoreElement = document.getElementById('currentScore');
        scoreElement.textContent = this.totalScore;
        scoreElement.style.transform = 'scale(1.3)';
        scoreElement.style.color = scoreData.color;
        
        setTimeout(() => {
            scoreElement.style.transform = 'scale(1)';
            scoreElement.style.color = '#9333ea';
        }, 300);
    }
    
    updateUI() {
        // 현재 점수
        document.getElementById('currentScore').textContent = this.totalScore;
        document.getElementById('throwCount').textContent = this.throwCount;
        
        // 최근 기록
        const recentScoresDiv = document.getElementById('recentScores');
        if (this.scoreHistory.length === 0) {
            recentScoresDiv.innerHTML = '<p class="text-gray-500 text-center text-sm">아직 던진 다트가 없습니다</p>';
        } else {
            recentScoresDiv.innerHTML = this.scoreHistory.slice(0, 10).map((s, i) => `
                <div class="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span class="text-gray-600">#${this.throwCount - i}</span>
                    <span class="font-bold" style="color: ${s.color}">${s.type}</span>
                    <span class="font-bold text-purple-600">${s.score}점</span>
                </div>
            `).join('');
        }
        
        // 통계
        const avgScore = this.throwCount > 0 ? Math.round(this.totalScore / this.throwCount) : 0;
        const maxScore = this.scoreHistory.length > 0 ? Math.max(...this.scoreHistory.map(s => s.score)) : 0;
        
        document.getElementById('avgScore').textContent = avgScore;
        document.getElementById('maxScore').textContent = maxScore;
        document.getElementById('bullseyeCount').textContent = this.bullseyeCount;
    }
    
    reset() {
        if (this.throwCount > 0 && !confirm('정말 게임을 초기화하시겠습니까?')) {
            return;
        }
        
        this.totalScore = 0;
        this.throwCount = 0;
        this.scoreHistory = [];
        this.bullseyeCount = 0;
        
        this.drawDartboard();
        this.updateUI();
    }
}

// 게임 시작
document.addEventListener('DOMContentLoaded', () => {
    new DartGame();
});
