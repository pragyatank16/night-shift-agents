# Tech-Debt Night Crew Morning Report (2026-12-23)

## Summary
- **Total Issues Processed:** 24
- **Successfully Fixed:** 3
- **Failed / Needs Human:** 21

## Fixed Issues
- **SQ-FIX-001**: Fixed successfully and verified by test suite (1 attempts, 158670ms).
- **SQ-FIX-002**: Fixed successfully and verified by test suite (1 attempts, 26282ms).
- **SQ-FIX-003**: Fixed successfully and verified by test suite (1 attempts, 108593ms).

## Failed Issues (Needs Human Attention)
- **SQ-FIX-004**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-004
Rule: javascript:S120
Message: Remove unused variable.
Component: night-shift-agents:src/sample/math.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_42ccf4e0f2adb42d
tirion: failed after 1s, no tool calls, gemini-3.5-flash-lite, session sess_42ccf4e0f2adb42d
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 9h21m2.181915988s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_42ccf4e0f2adb42d`, or now on another provider's model with `tirion --resume sess_42ccf4e0f2adb42d --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 25470ms). Requires human review.
- **SQ-FIX-005**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-005
Rule: javascript:S121
Message: Add default case to switch statement.
Component: night-shift-agents:src/sample/math.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_c02bb61c2771e2b8
tirion: Waiting for the memory pass to end; ctrl+c stops waiting and closes the session
tirion: failed after 3s, no tool calls, gemini-3.5-flash-lite, 2,021 input and 1 output tokens, $0.000608, session sess_c02bb61c2771e2b8
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 9h5m44.262886582s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_c02bb61c2771e2b8`, or now on another provider's model with `tirion --resume sess_c02bb61c2771e2b8 --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 20717ms). Requires human review.
- **SQ-FIX-101**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-101
Rule: javascript:S1481
Message: Remove the unused local variable 'unused'.
Component: night-shift-agents:fixtures/sample-code/sq101.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_da9a42dd40764727
tirion: failed after 1s, no tool calls, gemini-3.5-flash-lite, session sess_da9a42dd40764727
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 8h50m27.096138886s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_da9a42dd40764727`, or now on another provider's model with `tirion --resume sess_da9a42dd40764727 --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 14308ms). Requires human review.
- **SQ-FIX-102**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-102
Rule: javascript:S1075
Message: Refactor this hardcoded magic number into a constant.
Component: night-shift-agents:fixtures/sample-code/sq102.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_76a676ea1dcb05de
tirion: failed after 1s, no tool calls, gemini-3.5-flash-lite, session sess_76a676ea1dcb05de
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 8h35m15.685819181s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_76a676ea1dcb05de`, or now on another provider's model with `tirion --resume sess_76a676ea1dcb05de --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 11340ms). Requires human review.
- **SQ-FIX-103**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-103
Rule: javascript:S121
Message: Add a default case to this switch statement.
Component: night-shift-agents:fixtures/sample-code/sq103.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_5a8af5c6b4a95fa5
tirion: failed after 1s, no tool calls, gemini-3.5-flash-lite, session sess_5a8af5c6b4a95fa5
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 8h20m4.009041681s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_5a8af5c6b4a95fa5`, or now on another provider's model with `tirion --resume sess_5a8af5c6b4a95fa5 --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 11954ms). Requires human review.
- **SQ-FIX-104**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-104
Rule: javascript:S107
Message: Reduce the number of parameters from 6 to at most 4.
Component: night-shift-agents:fixtures/sample-code/sq104.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_355ed9fbbf80d7e8
tirion: failed after 1s, no tool calls, gemini-3.5-flash-lite, session sess_355ed9fbbf80d7e8
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 8h4m52.536286098s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_355ed9fbbf80d7e8`, or now on another provider's model with `tirion --resume sess_355ed9fbbf80d7e8 --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 11525ms). Requires human review.
- **SQ-FIX-105**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-105
Rule: javascript:S4144
Message: Update this function so that its implementation is not identical to 'dupCodeA'.
Component: night-shift-agents:fixtures/sample-code/sq105.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_0df46303860bbf21
tirion: failed after 2s, no tool calls, gemini-3.5-flash-lite, session sess_0df46303860bbf21
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 7h49m39.878038703s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_0df46303860bbf21`, or now on another provider's model with `tirion --resume sess_0df46303860bbf21 --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 12932ms). Requires human review.
- **SQ-FIX-106**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-106
Rule: javascript:S119
Message: Use '===' instead of '=='.
Component: night-shift-agents:fixtures/sample-code/sq106.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_2a0b6b2d2d928f84
tirion: failed after 1s, no tool calls, gemini-3.5-flash-lite, session sess_2a0b6b2d2d928f84
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 7h34m27.049657159s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_2a0b6b2d2d928f84`, or now on another provider's model with `tirion --resume sess_2a0b6b2d2d928f84 --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 12426ms). Requires human review.
- **SQ-FIX-107**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-107
Rule: javascript:S117
Message: Rename variable 'X_Y' to match camelCase regex.
Component: night-shift-agents:fixtures/sample-code/sq107.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_0f37a25d0d0cf232
tirion: failed after 1s, no tool calls, gemini-3.5-flash-lite, session sess_0f37a25d0d0cf232
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 7h19m14.741400629s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_0f37a25d0d0cf232`, or now on another provider's model with `tirion --resume sess_0f37a25d0d0cf232 --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 12340ms). Requires human review.
- **SQ-FIX-108**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-108
Rule: javascript:S1066
Message: Merge this if statement with the enclosing one.
Component: night-shift-agents:fixtures/sample-code/sq108.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_fe43011f86cb338a
tirion: failed after 1s, no tool calls, gemini-3.5-flash-lite, session sess_fe43011f86cb338a
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 7h4m2.361673282s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_fe43011f86cb338a`, or now on another provider's model with `tirion --resume sess_fe43011f86cb338a --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 12424ms). Requires human review.
- **SQ-FIX-109**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-109
Rule: javascript:S1145
Message: Remove this redundant boolean literal condition.
Component: night-shift-agents:fixtures/sample-code/sq109.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_4c1042b838840122
tirion: failed after 1s, no tool calls, gemini-3.5-flash-lite, session sess_4c1042b838840122
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 6h48m50.302550343s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_4c1042b838840122`, or now on another provider's model with `tirion --resume sess_4c1042b838840122 --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 11592ms). Requires human review.
- **SQ-FIX-110**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-110
Rule: javascript:S1186
Message: Add a nested comment or implementation to this empty block.
Component: night-shift-agents:fixtures/sample-code/sq110.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_730f8e81bd6b80dd
tirion: failed after 2s, no tool calls, gemini-3.5-flash-lite, session sess_730f8e81bd6b80dd
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 6h33m38.509005716s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_730f8e81bd6b80dd`, or now on another provider's model with `tirion --resume sess_730f8e81bd6b80dd --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 12334ms). Requires human review.
- **SQ-FIX-111**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-111
Rule: javascript:S1141
Message: Remove this unreachable code after return.
Component: night-shift-agents:fixtures/sample-code/sq111.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_558c182e19c08f60
tirion: failed after 1s, no tool calls, gemini-3.5-flash-lite, session sess_558c182e19c08f60
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 6h18m25.894755462s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_558c182e19c08f60`, or now on another provider's model with `tirion --resume sess_558c182e19c08f60 --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 12044ms). Requires human review.
- **SQ-FIX-112**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-112
Rule: javascript:S6369
Message: Use array join instead of string concatenation in a loop.
Component: night-shift-agents:fixtures/sample-code/sq112.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_1d07d14b1b9cde64
tirion: failed after 1s, no tool calls, gemini-3.5-flash-lite, session sess_1d07d14b1b9cde64
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 6h3m13.177155674s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_1d07d14b1b9cde64`, or now on another provider's model with `tirion --resume sess_1d07d14b1b9cde64 --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 12930ms). Requires human review.
- **SQ-FIX-113**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-113
Rule: javascript:S3523
Message: Use 'let' or 'const' instead of 'var'.
Component: night-shift-agents:fixtures/sample-code/sq113.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_ad1f966cdfc9a28a
tirion: failed after 2s, no tool calls, gemini-3.5-flash-lite, session sess_ad1f966cdfc9a28a
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 5h48m0.570437613s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_ad1f966cdfc9a28a`, or now on another provider's model with `tirion --resume sess_ad1f966cdfc9a28a --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 12903ms). Requires human review.
- **SQ-FIX-114**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-114
Rule: javascript:S106
Message: Remove this unauthorized console.log statement.
Component: night-shift-agents:fixtures/sample-code/sq114.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_672622068edba2c3
tirion: failed after 2s, no tool calls, gemini-3.5-flash-lite, session sess_672622068edba2c3
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 5h32m48.274837659s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_672622068edba2c3`, or now on another provider's model with `tirion --resume sess_672622068edba2c3 --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 12232ms). Requires human review.
- **SQ-FIX-115**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-115
Rule: javascript:S107
Message: Reduce the number of parameters from 8 to at most 4.
Component: night-shift-agents:fixtures/sample-code/sq115.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_36b87fec59a6cd08
tirion: failed after 2s, no tool calls, gemini-3.5-flash-lite, session sess_36b87fec59a6cd08
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 5h17m35.000237747s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_36b87fec59a6cd08`, or now on another provider's model with `tirion --resume sess_36b87fec59a6cd08 --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 13265ms). Requires human review.
- **SQ-FIX-116**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-116
Rule: javascript:S2234
Message: Review parameters and bitwise operators order.
Component: night-shift-agents:fixtures/sample-code/sq116.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_d8c6cd62e6763d29
tirion: failed after 2s, no tool calls, gemini-3.5-flash-lite, session sess_d8c6cd62e6763d29
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 5h2m21.770048118s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_d8c6cd62e6763d29`, or now on another provider's model with `tirion --resume sess_d8c6cd62e6763d29 --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 13254ms). Requires human review.
- **SQ-FIX-117**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-117
Rule: javascript:S1142
Message: Refactor error catch block to handle specific exceptions.
Component: night-shift-agents:fixtures/sample-code/sq117.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_381492856ebbab0b
tirion: failed after 1s, no tool calls, gemini-3.5-flash-lite, session sess_381492856ebbab0b
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 4h47m9.23812945s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_381492856ebbab0b`, or now on another provider's model with `tirion --resume sess_381492856ebbab0b --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 11838ms). Requires human review.
- **SQ-FIX-118**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-118
Rule: javascript:S1117
Message: Rename 'x_local' which shadows an outer parameter/variable.
Component: night-shift-agents:fixtures/sample-code/sq118.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_f10a1c292652cfee
tirion: failed after 1s, no tool calls, gemini-3.5-flash-lite, session sess_f10a1c292652cfee
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 4h31m57.157093761s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_f10a1c292652cfee`, or now on another provider's model with `tirion --resume sess_f10a1c292652cfee --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 12030ms). Requires human review.
- **SQ-FIX-119**: Failed with error: `Failed after 2 attempts: Command failed: C:\Users\hp\AppData\Local\Programs\tirion\tirion.exe --prompt Please fix the following SonarQube issue in our repository:
Issue Key: SQ-FIX-119
Rule: javascript:S1527
Message: Do not use 'eval()'.
Component: night-shift-agents:fixtures/sample-code/sq119.js

To run the tests do NOT use npm or bare node. Run this exact command: C:\Program Files\nodejs\node.exe --test src/**/*.test.js

Please inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.
tirion: session sess_ffab83555e9f0ac5
tirion: failed after 1s, no tool calls, gemini-3.5-flash-lite, session sess_ffab83555e9f0ac5
error: provider request failed: Google rejected request (RESOURCE_EXHAUSTED): You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-limits. To monitor your current usage, head to: https://aistudio.google.com/rate-limit. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 500, model: gemini-3.5-flash-lite, description: Generate content requests per day limit exceeded on Free Tier. See https://aistudio.google.com/docs/rate-limits. Please retry in 4h16m45.330693777s. · wait for Google's daily reset or ask Google for more quota
  next: wait for Google's daily reset or ask Google for more quota, then continue it in the session with `tirion --resume sess_ffab83555e9f0ac5`, or now on another provider's model with `tirion --resume sess_ffab83555e9f0ac5 --build-provider-profile <profile> --build-base-model <id>`
` (2 attempts, 11784ms). Requires human review.

---
_Generated automatically by the Omega tech-debt night crew._
