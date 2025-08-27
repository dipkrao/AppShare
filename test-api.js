const axios = require("axios");

const API_BASE_URL = "http://localhost:5000/api";

async function testAPI() {
  console.log("🧪 Testing AppShare Backend API...\n");

  try {
    // Test health endpoint
    console.log("1. Testing health endpoint...");
    const healthResponse = await axios.get(`${API_BASE_URL}/health`);
    console.log("✅ Health check passed:", healthResponse.data.message);
    console.log("   Timestamp:", healthResponse.data.timestamp);
    console.log("   Version:", healthResponse.data.version);

    // Test API info endpoint
    console.log("\n2. Testing API info endpoint...");
    const infoResponse = await axios.get(`${API_BASE_URL}`);
    console.log("✅ API info retrieved:", infoResponse.data.message);
    console.log(
      "   Available endpoints:",
      Object.keys(infoResponse.data.endpoints).length
    );

    // Test files endpoint (should return empty array initially)
    console.log("\n3. Testing files endpoint...");
    const filesResponse = await axios.get(`${API_BASE_URL}/files`);
    console.log("✅ Files endpoint working");
    console.log(
      "   Total files:",
      filesResponse.data.data.pagination.totalFiles
    );
    console.log(
      "   Current page:",
      filesResponse.data.data.pagination.currentPage
    );

    console.log("\n🎉 All API tests passed! The backend is working correctly.");
    console.log("\n📝 Next steps:");
    console.log("   1. Start your frontend application");
    console.log(
      "   2. Update the frontend API base URL to: http://localhost:5000/api"
    );
    console.log("   3. Test file uploads through the frontend");
  } catch (error) {
    if (error.code === "ECONNREFUSED") {
      console.error(
        "❌ Connection refused. Make sure the backend server is running on port 5000."
      );
      console.log("\n💡 To start the server:");
      console.log("   npm run dev");
    } else {
      console.error("❌ API test failed:", error.message);
      if (error.response) {
        console.error("   Status:", error.response.status);
        console.error("   Data:", error.response.data);
      }
    }
  }
}

// Run the test
testAPI();
