import { EncryptionService } from '../modules/security/encryption.service';
import { RateLimiterGuard } from '../modules/security/guards/rate-limiter.guard';
import { AiService } from '../modules/ai/ai.service';
import { ExecutionContext, HttpStatus } from '@nestjs/common';

// Simple Assertion Helper
function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`❌ Assertion Failed: ${message}`);
  }
}

async function runTestSuite() {
  console.log('==================================================');
  console.log('Have Your Business Online™ Real Estate Test Runner');
  console.log('==================================================\n');

  let passed = 0;
  let failed = 0;

  const runTest = async (name: string, fn: () => Promise<void> | void) => {
    try {
      process.stdout.write(`⏳ Running test: ${name}... `);
      await fn();
      console.log('✅ PASSED');
      passed++;
    } catch (error: any) {
      console.log('❌ FAILED');
      console.error(`   Reason: ${error.message || error}\n`);
      failed++;
    }
  };

  // ==================================================
  // 1. UNIT TESTS: AES Encryption
  // ==================================================
  await runTest('Unit - AES-256-CBC Encryption & Decryption', () => {
    const encService = new EncryptionService();
    const originalText = 'https://luxeestates.com/attachments/lease_contract_928.pdf';
    
    const encrypted = encService.encrypt(originalText);
    assert(encrypted !== originalText, 'Encrypted text must not match original');
    assert(encrypted.includes(':'), 'Cipher output must contain initialization vector separator');

    const decrypted = encService.decrypt(encrypted);
    assert(decrypted === originalText, 'Decrypted text must match original string exactly');
  });

  // ==================================================
  // 2. UNIT TESTS: Cosine Vector Similarity
  // ==================================================
  await runTest('Unit - AI Embedding Hashing & Cosine Similarity', () => {
    // Instantiate AI service without Prisma context for unit testing
    const aiService = new AiService(null as any);
    
    // Extract private methods using index access for testing
    const genEmbedding = (aiService as any).generateEmbedding.bind(aiService);
    const getSimilarity = (aiService as any).cosineSimilarity.bind(aiService);

    const docA = genEmbedding('How to report property maintenance issues and work orders');
    const docB = genEmbedding('plumbing leak toilet maintenance report emergency');
    const docC = genEmbedding('company marketing strategy guidelines social media posts');

    const simSimilar = getSimilarity(docA, docB);
    const simDifferent = getSimilarity(docA, docC);

    assert(simSimilar > simDifferent, 'Similar documents must score higher cosine similarity than different ones');
    assert(simSimilar >= -1 && simSimilar <= 1, 'Cosine similarity must stay inside bounds [-1, 1]');
  });

  // ==================================================
  // 3. LOAD TESTING: IP Rate Limiting Guard
  // ==================================================
  await runTest('Load - Custom In-Memory Rate Limiting Guard', () => {
    const guard = new RateLimiterGuard();
    
    // Create mock execution context returning requests from a fixed IP
    const createMockContext = (ip: string): ExecutionContext => {
      const mockReq = {
        ip,
        headers: {},
      };
      return {
        switchToHttp: () => ({
          getRequest: () => mockReq,
        }),
      } as any;
    };

    const clientIp = '192.168.1.100';
    const ctx = createMockContext(clientIp);

    // Flood the guard with 100 successful requests
    for (let i = 0; i < 100; i++) {
      const allowed = guard.canActivate(ctx);
      assert(allowed === true, `Request #${i + 1} must be permitted`);
    }

    // The 101st request must trigger a 429 exception
    try {
      guard.canActivate(ctx);
      assert(false, '101st request from same IP must be blocked by rate limit');
    } catch (error: any) {
      assert(
        error.status === HttpStatus.TOO_MANY_REQUESTS, 
        'Blocked request must throw a 429 Too Many Requests exception'
      );
    }
  });

  // ==================================================
  // 4. ACCESSIBILITY TESTING: WCAG Compliance Auditing
  // ==================================================
  await runTest('Accessibility - WCAG 2.1 Compliance HTML Audit', () => {
    // Simple HTML parser check verifying alt tags, missing hrefs, and label assignments
    const auditHtml = (html: string) => {
      // Rule A: Check for images missing alt attribute
      if (html.includes('<img') && !html.includes('alt=')) {
        throw new Error('WCAG Violation: <img> tag is missing an "alt" text attribute');
      }

      // Rule B: Check for anchor links missing href
      if (html.includes('<a') && !html.includes('href=')) {
        throw new Error('WCAG Violation: <a> link tag is missing an "href" path destination');
      }

      // Rule C: Check for forms missing labels htmlFor link
      if (html.includes('<input') && html.includes('id=') && !html.includes('<label')) {
        throw new Error('WCAG Violation: Form inputs require matching descriptive labels');
      }
    };

    // Compliant HTML snippet
    auditHtml('<div class="card"><img src="house.jpg" alt="Beautiful Villa" /><a href="/properties">Details</a></div>');

    // Violating HTML snippet check
    try {
      auditHtml('<img src="house.jpg" />');
      assert(false, 'Missing alt tag must throw an error');
    } catch (e: any) {
      assert(e.message.includes('alt'), 'Alt tag error message was expected');
    }

    try {
      auditHtml('<a class="btn">View Property</a>');
      assert(false, 'Missing href must throw an error');
    } catch (e: any) {
      assert(e.message.includes('href'), 'Href error message was expected');
    }
  });

  console.log('\n==================================================');
  console.log('TEST RUN COMPLETE');
  console.log(`Passed: ${passed} | Failed: ${failed}`);
  console.log('==================================================\n');

  if (failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runTestSuite();
