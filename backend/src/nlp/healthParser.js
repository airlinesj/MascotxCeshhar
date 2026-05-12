/**
 * NLP Parser for SafeVoice
 * Extracts medical entities from transcribed voice notes
 * Identifies: Medication, Start Date, Dosage
 */

class HealthNLPParser {
  constructor() {
    this.medicationPatterns = [
      /\b(?:prep|pep|truvada|biktarvy|atripla|tenofovir|emtricitabine|efavirenz|contraceptive|pill|implant|injection|iud|norplant|depo|yasmin|yaz|ortho|lo loestrin|ocella)\b/gi,
      /\b(?:birth control|prophylaxis|prevention medication|antiretroviral|art)\b/gi
    ];

    this.dosagePatterns = [
      /(\d+)\s*(?:mg|mcg|ml|cc|unit|tablet|pill|capsule|injection)/gi,
      /(?:one|two|three|four|five|six|seven|eight|nine|ten)\s*(?:tablet|pill|capsule|dose)/gi,
      /(?:daily|twice daily|every 8 hours|every 12 hours|weekly|monthly)/gi
    ];

    this.datePatterns = [
      /(?:started|began|commenced|started taking)\s+(?:on\s+)?(\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|\w+\s+\d{1,2}(?:st|nd|rd|th)?(?:\s+\d{4})?)/gi,
      /(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})/g,
      /(\w+\s+\d{1,2}(?:st|nd|rd|th)?)/g
    ];

    this.contextKeywords = {
      exam: ['exam', 'test', 'midterm', 'finals', 'assessment'],
      stress: ['stressed', 'anxious', 'worried', 'pressure'],
      travel: ['traveling', 'trip', 'abroad', 'visiting'],
      illness: ['sick', 'illness', 'fever', 'cough', 'cold'],
      reminder: ['remind', 'reminder', 'don\'t forget', 'memory']
    };
  }

  /**
   * Extract all medical entities from transcribed text
   * @param {string} transcript - Transcribed voice note
   * @returns {object} - Extracted entities
   */
  parseVoiceTranscript(transcript) {
    if (!transcript || typeof transcript !== 'string') {
      throw new Error('Invalid transcript provided');
    }

    const normalized = transcript.toLowerCase();

    return {
      medications: this.extractMedications(normalized),
      dosages: this.extractDosages(normalized),
      startDates: this.extractStartDates(normalized),
      context: this.extractContext(normalized),
      confidence: this.calculateConfidence(normalized),
      rawTranscript: transcript,
      extractedAt: new Date()
    };
  }

  /**
   * Extract medication names from text
   * @private
   */
  extractMedications(text) {
    const medications = [];
    
    for (const pattern of this.medicationPatterns) {
      const matches = text.match(pattern);
      if (matches) {
        medications.push(...matches.map(m => m.trim()));
      }
    }

    return [...new Set(medications.map(m => m.toLowerCase()))]; // Remove duplicates
  }

  /**
   * Extract dosage information
   * @private
   */
  extractDosages(text) {
    const dosages = [];

    for (const pattern of this.dosagePatterns) {
      const matches = text.match(pattern);
      if (matches) {
        dosages.push(...matches);
      }
    }

    return dosages;
  }

  /**
   * Extract start dates
   * @private
   */
  extractStartDates(text) {
    const dates = [];

    for (const pattern of this.datePatterns) {
      const matches = text.match(pattern);
      if (matches) {
        dates.push(...matches);
      }
    }

    return dates;
  }

  /**
   * Extract contextual information (exam week, travel, etc.)
   * @private
   */
  extractContext(text) {
    const context = {};

    for (const [key, keywords] of Object.entries(this.contextKeywords)) {
      context[key] = keywords.some(keyword => text.includes(keyword.toLowerCase()));
    }

    return context;
  }

  /**
   * Calculate confidence score based on entity extraction
   * @private
   */
  calculateConfidence(text) {
    let score = 0.5; // Base score
    let detections = 0;

    if (this.extractMedications(text).length > 0) {
      score += 0.2;
      detections++;
    }

    if (this.extractDosages(text).length > 0) {
      score += 0.15;
      detections++;
    }

    if (this.extractStartDates(text).length > 0) {
      score += 0.15;
      detections++;
    }

    return Math.min(score, 1.0);
  }

  /**
   * Validate extracted prescription data
   * @param {object} extracted - Data extracted by parseVoiceTranscript
   * @returns {object} - Validation result
   */
  validateExtraction(extracted) {
    return {
      isMedicationPresent: extracted.medications.length > 0,
      isDosagePresent: extracted.dosages.length > 0,
      isDatePresent: extracted.startDates.length > 0,
      isComplete: extracted.medications.length > 0 && extracted.dosages.length > 0,
      confidence: extracted.confidence,
      needsManualReview: extracted.confidence < 0.6
    };
  }
}

module.exports = HealthNLPParser;
