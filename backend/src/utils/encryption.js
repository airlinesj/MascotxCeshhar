const crypto = require('crypto');

/**
 * SafeVoice Encryption Utility
 * Uses AES-256-GCM for secure encryption of health data
 * Ensures 100% student privacy compliance
 */

class EncryptionService {
  constructor(masterKey) {
    if (!masterKey || masterKey.length !== 64) {
      throw new Error('Master key must be 64 hex characters (32 bytes)');
    }
    this.masterKey = Buffer.from(masterKey, 'hex');
  }

  /**
   * Encrypts sensitive health data
   * @param {string} plaintext - Data to encrypt
   * @returns {object} - Encrypted data with IV and auth tag
   */
  encrypt(plaintext) {
    try {
      // Generate random IV (Initialization Vector)
      const iv = crypto.randomBytes(16);
      
      // Create cipher using AES-256-GCM
      const cipher = crypto.createCipheriv('aes-256-gcm', this.masterKey, iv);
      
      // Encrypt the plaintext
      let encrypted = cipher.update(plaintext, 'utf8', 'hex');
      encrypted += cipher.final('hex');
      
      // Get authentication tag
      const authTag = cipher.getAuthTag();
      
      return {
        iv: iv.toString('hex'),
        encryptedData: encrypted,
        authTag: authTag.toString('hex'),
        algorithm: 'aes-256-gcm'
      };
    } catch (error) {
      throw new Error(`Encryption failed: ${error.message}`);
    }
  }

  /**
   * Decrypts health data
   * @param {object} encryptedPayload - Object containing iv, encryptedData, authTag
   * @returns {string} - Decrypted plaintext
   */
  decrypt(encryptedPayload) {
    try {
      const { iv, encryptedData, authTag } = encryptedPayload;
      
      if (!iv || !encryptedData || !authTag) {
        throw new Error('Invalid encrypted payload structure');
      }

      // Convert hex strings back to buffers
      const ivBuffer = Buffer.from(iv, 'hex');
      const authTagBuffer = Buffer.from(authTag, 'hex');
      
      // Create decipher
      const decipher = crypto.createDecipheriv('aes-256-gcm', this.masterKey, ivBuffer);
      decipher.setAuthTag(authTagBuffer);
      
      // Decrypt the data
      let decrypted = decipher.update(encryptedData, 'hex', 'utf8');
      decrypted += decipher.final('utf8');
      
      return decrypted;
    } catch (error) {
      throw new Error(`Decryption failed: ${error.message}`);
    }
  }

  /**
   * Encrypts an object (e.g., prescription data)
   * @param {object} dataObj - Object to encrypt
   * @returns {object} - Encrypted payload
   */
  encryptObject(dataObj) {
    const jsonString = JSON.stringify(dataObj);
    return this.encrypt(jsonString);
  }

  /**
   * Decrypts and parses an object
   * @param {object} encryptedPayload - Encrypted payload
   * @returns {object} - Decrypted object
   */
  decryptObject(encryptedPayload) {
    const decrypted = this.decrypt(encryptedPayload);
    return JSON.parse(decrypted);
  }

  /**
   * Generates a secure master key for initialization
   * @returns {string} - 64-character hex string suitable for AES-256
   */
  static generateMasterKey() {
    return crypto.randomBytes(32).toString('hex');
  }

  /**
   * Hash sensitive identifiers (e.g., student IDs) for audit logging
   * @param {string} identifier - Value to hash
   * @returns {string} - SHA-256 hash
   */
  static hashIdentifier(identifier) {
    return crypto
      .createHash('sha256')
      .update(identifier)
      .digest('hex');
  }
}

module.exports = EncryptionService;
