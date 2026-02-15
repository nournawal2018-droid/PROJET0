const router = require('../src/router');

async function runTests() {
  console.log("Running AI Agent Factory Tests...\n");

  // Test Case 1: Authorized Sender
  console.log("Test Case 1: Authorized Sender (+212602872279)");
  const authorizedMsg = {
    from: '+212602872279',
    to: '+212709014294',
    text: 'Hello, can you help me with a SQL query?'
  };
  await router.handleMessage(authorizedMsg);
  console.log("--- End of Test Case 1 ---\n");

  // Test Case 2: Unauthorized Sender
  console.log("Test Case 2: Unauthorized Sender (+123456789)");
  const unauthorizedMsg = {
    from: '+123456789',
    to: '+212709014294',
    text: 'Hey, I am trying to hack this.'
  };
  await router.handleMessage(unauthorizedMsg);
  console.log("--- End of Test Case 2 ---\n");

  // Test Case 3: Wrong Target Number
  console.log("Test Case 3: Wrong Target Number (+212000000)");
  const wrongTargetMsg = {
    from: '+212602872279',
    to: '+212000000',
    text: 'Hello?'
  };
  await router.handleMessage(wrongTargetMsg);
  console.log("--- End of Test Case 3 ---\n");
}

runTests().catch(console.error);
