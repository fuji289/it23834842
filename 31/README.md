# Singlish to Sinhala Translator - Automated Tests

This project contains automated tests for the Singlish to Sinhala translator application available at https://www.swifttranslator.com/

## Assignment Details
- **Course**: IT3040 - ITPM Semester 1
- **Assignment**: Assignment 1
- **Option**: Option 1 (Singlish to Sinhala)

## Test Coverage

### Total Test Cases: 35
- **Positive Functional Tests**: 24 test cases
- **Negative Functional Tests**: 10 test cases
- **UI Tests**: 1 test case

### Test Categories Covered:
1. **Sentence Structures**
   - Simple sentences
   - Compound sentences
   - Complex sentences

2. **Interrogative and Imperative Forms**
   - Questions (interrogative)
   - Commands (imperative)

3. **Positive vs Negative Sentence Forms**
   - Positive affirmations
   - Negative statements

4. **Daily Language Usage**
   - Common greetings, requests, and responses
   - Polite vs informal phrasing
   - Frequently used day-to-day expressions

5. **Word Combinations and Phrase Patterns**
   - Multi-word expressions
   - Common collocations
   - Repeated word expressions for emphasis

6. **Grammatical Forms**
   - Tense variations (past, present, future)
   - Negation patterns
   - Singular/plural usage and pronoun variations
   - Request forms with varying politeness

7. **Input Length Variation**
   - Short inputs (≤ 30 characters)
   - Medium inputs (31–299 characters)
   - Long inputs (≥ 300 characters)

8. **Mixed Language Content**
   - English technical/brand terms embedded in Singlish
   - Place names and common English words
   - English abbreviations

9. **Punctuation and Formatting**
   - Punctuation marks
   - Currency, time formats, dates
   - Multiple spaces, line breaks, paragraph inputs

10. **Informal Language**
    - Slang and colloquial phrasing

11. **UI Testing**
    - Real-time output updating

## Prerequisites

- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)

## Installation

1. Clone or download this repository

2. Navigate to the project directory:
```bash
cd singlish-translator-tests
```

3. Install dependencies:
```bash
npm install
```

4. Install Playwright browsers:
```bash
npx playwright install chromium
```

## Running Tests

### Run all tests (headless mode):
```bash
npm test
```

### Run tests with browser visible:
```bash
npm run test:headed
```

### Run tests in UI mode (interactive):
```bash
npm run test:ui
```

### View test report:
```bash
npm run test:report
```

## Project Structure

```
singlish-translator-tests/
├── tests/
│   └── translator.spec.ts    # Main test file with all 35 test cases
├── playwright.config.ts       # Playwright configuration
├── package.json              # Project dependencies
└── README.md                 # This file
```

## Test Case Naming Convention

- **Positive Functional Tests**: `Pos_Fun_XXXX`
- **Negative Functional Tests**: `Neg_Fun_XXXX`
- **Positive UI Tests**: `Pos_UI_XXXX`
- **Negative UI Tests**: `Neg_UI_XXXX`

## Test Execution Notes

1. Tests run sequentially (not in parallel) to avoid race conditions
2. Each test navigates to the translator page
3. Input is entered into the Singlish input field
4. The system's real-time conversion is observed
5. Actual output is compared with expected output
6. Results are logged to console and included in the test report

## Expected Outputs

All expected outputs are defined in the test cases based on:
- The Singlish character combinations from the application's Help page
- Standard Sinhala Unicode characters
- Proper grammatical structure in Sinhala

## Troubleshooting

### Tests failing to find elements:
The test script uses multiple selector strategies to locate input/output fields. If the website structure changes, you may need to update the selectors in `translator.spec.ts`.

### Timeout errors:
If tests timeout, you can increase the timeout in `playwright.config.ts`:
```typescript
timeout: 60000, // 60 seconds
```

### Browser installation issues:
If Playwright browsers don't install correctly:
```bash
npx playwright install --force chromium
```

## Contact

For questions or issues, please refer to the assignment guidelines or contact the course instructor.

## License

This project is created for educational purposes as part of the IT3040 ITPM course assignment.
