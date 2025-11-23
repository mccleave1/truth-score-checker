import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

async function testTruthScoreAPI() {
  try {
    console.log('🧪 Testing Truth Score Checker API...\n');

    // Test 1: Register a user
    console.log('1️⃣ Testing user registration...');
    const registerResponse = await axios.post(`${API_BASE}/auth/register`, {
      name: 'Test User',
      email: 'test@example.com',
      password: 'testpassword123'
    });
    
    const token = registerResponse.data.token;
    console.log('✅ User registered successfully');
    console.log(`📝 Token: ${token.substring(0, 20)}...`);

    // Test 2: Analyze text for truth score
    console.log('\n2️⃣ Testing text analysis...');
    const testText = `
    The Earth is approximately 4.5 billion years old and orbits the Sun at an average distance of 93 million miles. 
    Water boils at 100 degrees Celsius at sea level. The human brain contains approximately 86 billion neurons.
    These are well-established scientific facts supported by extensive research and evidence.
    `;

    const analysisResponse = await axios.post(`${API_BASE}/analysis/analyze`, {
      text: testText
    }, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    console.log('✅ Text analysis completed');
    console.log(`📊 Truth Score: ${analysisResponse.data.truthScore}/100`);
    console.log(`🚨 Hallucination Flag: ${analysisResponse.data.hallucination_flag}`);
    console.log(`📋 Report Summary: ${analysisResponse.data.report.summary}`);

    // Test 3: Get analysis history
    console.log('\n3️⃣ Testing analysis history...');
    const historyResponse = await axios.get(`${API_BASE}/analysis/history`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    console.log('✅ Analysis history retrieved');
    console.log(`📈 Total analyses: ${historyResponse.data.analyses.length}`);

    // Test 4: Get user profile
    console.log('\n4️⃣ Testing user profile...');
    const profileResponse = await axios.get(`${API_BASE}/user/profile`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    console.log('✅ User profile retrieved');
    console.log(`👤 User: ${profileResponse.data.user.name} (${profileResponse.data.user.email})`);
    console.log(`📊 Statistics: ${profileResponse.data.statistics.total_analyses} analyses, avg score: ${profileResponse.data.statistics.average_truth_score}`);

    console.log('\n🎉 All API tests passed successfully!');

  } catch (error) {
    console.error('❌ API test failed:', error.response?.data || error.message);
  }
}

testTruthScoreAPI();
