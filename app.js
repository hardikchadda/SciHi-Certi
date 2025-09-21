// Certificate Verification Application (standalone, works locally)
class CertificateApp {
  constructor() {
    this.certificates = [];
    this.fuse = null;
    this.currentCertificate = null;
    this.driveConfig = null;
    this.init();
  }

  async init() {
    await this.loadCertificates();
    this.setupFuzzySearch();
    this.setupEventListeners();
  }

  async loadCertificates() {
    try {
      // Embedded data so it works from file:// without a server
      const data = {
        certificates: [
          { id: 1, name: "Nihar Bhushan", serialNumber: "SH001", imageNumber: 1, grade: "Grade 10" },
          { id: 2, name: "Stuti Prakash", serialNumber: "SH002", imageNumber: 2, grade: "Grade 10" },
          { id: 3, name: "Umang Singh", serialNumber: "SH003", imageNumber: 3, grade: "Grade 11" },
          { id: 4, name: "Ishanvi Gupta", serialNumber: "SH004", imageNumber: 4, grade: "Grade 10" },
          { id: 5, name: "Gitaj Bedi", serialNumber: "SH005", imageNumber: 5, grade: "Grade 10" },
          { id: 6, name: "Abhilasha Sinha", serialNumber: "SH006", imageNumber: 6, grade: "Grade 12" },
          { id: 7, name: "Dhun satsangi", serialNumber: "SH007", imageNumber: 7, grade: "Grade 10" },
          { id: 8, name: "Samardh Gazzala", serialNumber: "SH008", imageNumber: 8, grade: "Grade 9" },
          { id: 9, name: "Prithvi Gupta", serialNumber: "SH009", imageNumber: 9, grade: "Grade 10" },
          { id: 10, name: "Aarna Dayal", serialNumber: "SH010", imageNumber: 10, grade: "Grade 12" },
          { id: 11, name: "Deeksha kushwah", serialNumber: "SH011", imageNumber: 11, grade: "Grade 11" },
          { id: 12, name: "Anshika hi", serialNumber: "SH012", imageNumber: 12, grade: "Grade 11" },
          { id: 13, name: "Anhad Solanki", serialNumber: "SH013", imageNumber: 13, grade: "Grade 9" },
          { id: 14, name: "Shabdha Pyari Cheekatla", serialNumber: "SH014", imageNumber: 14, grade: "Grade 10" },
          { id: 15, name: "Anshika", serialNumber: "SH015", imageNumber: 15, grade: "Grade 11" },
          { id: 16, name: "Nathaniel Thomas", serialNumber: "SH016", imageNumber: 16, grade: "Grade 9" },
          { id: 17, name: "Meher Mathur", serialNumber: "SH017", imageNumber: 17, grade: "Grade 11" },
          { id: 18, name: "Bani Vuppuluri", serialNumber: "SH018", imageNumber: 18, grade: "Grade 10" },
          { id: 19, name: "Muskan prajapati", serialNumber: "SH019", imageNumber: 19, grade: "Grade 12" },
          { id: 20, name: "N.Anand Saran Varma", serialNumber: "SH020", imageNumber: 20, grade: "Grade 10" },
          { id: 21, name: "DINAVAHI MAHIMA SAHANTHI", serialNumber: "SH021", imageNumber: 21, grade: "Grade 10" },
          { id: 22, name: "Khushi Sharma", serialNumber: "SH022", imageNumber: 22, grade: "Grade 11" },
          { id: 23, name: "Mehar Vrishti", serialNumber: "SH023", imageNumber: 23, grade: "Grade 12" },
          { id: 24, name: "Alekhya Kotti", serialNumber: "SH024", imageNumber: 24, grade: "Grade 12" },
          { id: 25, name: "R.Hamsasaraswathi", serialNumber: "SH025", imageNumber: 25, grade: "Grade 9" },
          { id: 26, name: "Baani Satsangi", serialNumber: "SH026", imageNumber: 26, grade: "Grade 11" },
          { id: 27, name: "Surat Satsangi", serialNumber: "SH027", imageNumber: 27, grade: "Grade 12" },
          { id: 28, name: "Alakh Satsangi", serialNumber: "SH028", imageNumber: 28, grade: "Grade 10" },
          { id: 29, name: "Sajani Gupta", serialNumber: "SH029", imageNumber: 29, grade: "Grade 12" },
          { id: 30, name: "Deepak Anand", serialNumber: "SH030", imageNumber: 30, grade: "Grade 9" },
          { id: 31, name: "Astuti Satsangi", serialNumber: "SH031", imageNumber: 31, grade: "Grade 12" },
          { id: 32, name: "Gunjan rajoriya.", serialNumber: "SH032", imageNumber: 32, grade: "Grade 12" },
          { id: 33, name: "Deeksha kushwah", serialNumber: "SH033", imageNumber: 33, grade: "Grade 11" },
          { id: 34, name: "Vaishnavi Gupta", serialNumber: "SH034", imageNumber: 34, grade: "Grade 11" },
          { id: 35, name: "Sumiran Taneja", serialNumber: "SH035", imageNumber: 35, grade: "Grade 11" },
          { id: 36, name: "Bijinepalli Bani Satsangi", serialNumber: "SH036", imageNumber: 36, grade: "Grade 11" },
          { id: 37, name: "Sparsh Caprihan", serialNumber: "SH037", imageNumber: 37, grade: "Grade 9" },
          { id: 38, name: "Lakkireddy Hamsini", serialNumber: "SH038", imageNumber: 38, grade: "Grade 11" },
          { id: 39, name: "Pragya Sharma", serialNumber: "SH039", imageNumber: 39, grade: "Grade 11" },
          { id: 40, name: "Mohammed Owais Sayed", serialNumber: "SH040", imageNumber: 40, grade: "Grade 12" },
          { id: 41, name: "P. Suvanaa Iyer", serialNumber: "SH041", imageNumber: 41, grade: "Grade 10" },
          { id: 42, name: "D hansini", serialNumber: "SH042", imageNumber: 42, grade: "Grade 11" },
          { id: 43, name: "Shabda Saheli.KH", serialNumber: "SH043", imageNumber: 43, grade: "Grade 10" },
          { id: 44, name: "Binti swamicharan Sawarkar", serialNumber: "SH044", imageNumber: 44, grade: "Grade 11" },
          { id: 45, name: "Sana Kalyan", serialNumber: "SH045", imageNumber: 45, grade: "Grade 9" },
          { id: 46, name: "Dhur Satsangi", serialNumber: "SH046", imageNumber: 46, grade: "Grade 10" },
          { id: 47, name: "NISHCHAY SHARAN SRIVASTAVA", serialNumber: "SH047", imageNumber: 47, grade: "Grade 10" },
          { id: 48, name: "M. S. YOGAMITHRAN", serialNumber: "SH048", imageNumber: 48, grade: "Grade 11" },
          { id: 49, name: "Dasari Sreshta", serialNumber: "SH049", imageNumber: 49, grade: "Grade 11" },
          { id: 50, name: "Nancy", serialNumber: "SH050", imageNumber: 50, grade: "Grade 12" },
          { id: 51, name: "Mahima Rathor", serialNumber: "SH051", imageNumber: 51, grade: "Grade 11" },
          { id: 52, name: "Shagun", serialNumber: "SH052", imageNumber: 52, grade: "Grade 12" },
          { id: 53, name: "Nidhi Rajput", serialNumber: "SH053", imageNumber: 53, grade: "Grade 12" },
          { id: 54, name: "Surat Sahni", serialNumber: "SH054", imageNumber: 54, grade: "Grade 12" },
          { id: 55, name: "Yashika Verma", serialNumber: "SH055", imageNumber: 55, grade: "Grade 12" },
          { id: 56, name: "Sargun pyari Gupta", serialNumber: "SH056", imageNumber: 56, grade: "Grade 11" },
          { id: 57, name: "Surat Sarup", serialNumber: "SH057", imageNumber: 57, grade: "Grade 12" },
          { id: 58, name: "Sakshi Gupta", serialNumber: "SH058", imageNumber: 58, grade: "Grade 12" },
          { id: 59, name: "Shweta Verma", serialNumber: "SH059", imageNumber: 59, grade: "Grade 12" },
          { id: 60, name: "Manveer kumar", serialNumber: "SH060", imageNumber: 60, grade: "Grade 12" },
          { id: 61, name: "Kavish Bansal", serialNumber: "SH061", imageNumber: 61, grade: "Grade 11" },
          { id: 62, name: "Arjun Jain", serialNumber: "SH062", imageNumber: 62, grade: "Grade 11" },
          { id: 63, name: "Nevaan berry", serialNumber: "SH063", imageNumber: 63, grade: "Grade 9" },
          { id: 64, name: "Aarav Dixit", serialNumber: "SH064", imageNumber: 64, grade: "Grade 10" },
          { id: 65, name: "Atharv Khandelwal", serialNumber: "SH065", imageNumber: 65, grade: "Grade 9" },
          { id: 66, name: "Khagyanshu kanwariya", serialNumber: "SH066", imageNumber: 66, grade: "Grade 12" },
          { id: 67, name: "Divyam Gupta", serialNumber: "SH067", imageNumber: 67, grade: "Grade 9" },
          { id: 68, name: "MANAN CHUG", serialNumber: "SH068", imageNumber: 68, grade: "Grade 10" },
          { id: 69, name: "MANAN CHUG", serialNumber: "SH069", imageNumber: 69, grade: "Grade 10" },
          { id: 70, name: "Mimans gupta", serialNumber: "SH070", imageNumber: 70, grade: "Grade 10" },
          { id: 71, name: "Naman Sharma", serialNumber: "SH071", imageNumber: 71, grade: "Grade 12" },
          { id: 72, name: "Krishna Gupta", serialNumber: "SH072", imageNumber: 72, grade: "Grade 9" }
        ],
        driveConfig: {
          baseFolderId: "1nCasOYjFGQb9gjMYwtxHFnNhlG8YLiwt",
          baseUrl: "https://drive.google.com/uc?export=view&id="
        }
      };

      this.certificates = data.certificates;
      this.driveConfig = data.driveConfig;
      console.log(`Loaded ${this.certificates.length} certificates`);
    } catch (error) {
      console.error('Error loading certificates:', error);
      this.showError('Failed to load certificate data. Please try again later.');
    }
  }

  setupFuzzySearch() {
    const options = {
      keys: ['name'],
      includeScore: true,
      threshold: 0.4,
      distance: 100,
      minMatchCharLength: 2,
      shouldSort: true,
      includeMatches: true
    };
    this.fuse = new Fuse(this.certificates, options);
  }

  setupEventListeners() {
    const searchForm = document.getElementById('searchForm');
    const nameInput = document.getElementById('nameInput');
    const confirmBtn = document.getElementById('confirmBtn');
    const backBtn = document.getElementById('backBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const newSearchBtn = document.getElementById('newSearchBtn');
    const tryAgainBtn = document.getElementById('tryAgainBtn');

    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = nameInput.value.trim();
      if (name) this.searchCertificate(name);
    });

    nameInput.addEventListener('input', this.debounce((e) => {
      const query = e.target.value.trim();
      if (query.length >= 2) this.showSearchSuggestions(query);
    }, 200));

    confirmBtn.addEventListener('click', () => this.confirmCertificate());
    backBtn.addEventListener('click', () => this.showSearchSection());
    downloadBtn.addEventListener('click', () => this.downloadCertificate());
    newSearchBtn.addEventListener('click', () => this.showSearchSection());
    tryAgainBtn.addEventListener('click', () => this.showSearchSection());
  }

  searchCertificate(query) {
    this.showLoading();

    // No artificial delay to keep it fast
    const results = this.fuse.search(query);

    if (results.length > 0) {
      this.currentCertificate = results[0].item;
      this.showResult(this.currentCertificate);
    } else {
      const lenient = this.searchLenient(query);
      if (lenient.length > 0) {
        this.currentCertificate = lenient[0];
        this.showResult(this.currentCertificate);
      } else {
        this.showNoResults();
      }
    }
  }

  searchLenient(query) {
    const queryLower = query.toLowerCase();
    const words = queryLower.split(' ').filter(Boolean);
    return this.certificates.filter(cert => {
      const nameLower = cert.name.toLowerCase();
      return words.every(word => nameLower.includes(word) || this.calculateSimilarity(word, nameLower) > 0.6);
    });
  }

  calculateSimilarity(str1, str2) {
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;
    if (longer.length === 0) return 1.0;
    const matches = this.countMatches(longer, shorter);
    return matches / longer.length;
  }

  countMatches(str1, str2) {
    let matches = 0;
    for (let char of str1) if (str2.includes(char)) matches++;
    return matches;
  }

  showSearchSuggestions(_query) {
    // Optional: could implement suggestions dropdown
  }

  showLoading() {
    this.hideAllSections();
    document.getElementById('loadingState').style.display = 'flex';
  }

  showResult(certificate) {
    this.hideAllSections();
    const resultsSection = document.getElementById('resultsSection');
    const certificateImage = document.getElementById('certificateImage');
    const participantName = document.getElementById('participantName');
    const serialNumber = document.getElementById('serialNumber');
    const imageLoader = document.getElementById('imageLoader');

    // Improve reliability: try multiple Google Drive endpoints
    certificateImage.referrerPolicy = 'no-referrer';

    // Show loader and prepare image fade-in
    if (imageLoader) imageLoader.style.display = 'flex';
    certificateImage.classList.remove('visible');
    certificateImage.onload = () => {
      if (imageLoader) imageLoader.style.display = 'none';
      certificateImage.classList.add('visible');
    };

    const imageMap = this.getImageIdMap();
    const fileId = imageMap[certificate.imageNumber];
    const candidates = fileId ? this.getCandidateUrls(fileId) : [];

    if (candidates.length > 0) {
      this.setImageWithFallback(certificateImage, candidates);
    } else {
      // Fallback if we don't have an ID
      certificateImage.src = this.generateImageUrl(certificate.imageNumber);
    }

    participantName.textContent = certificate.name;
    serialNumber.textContent = certificate.serialNumber;

    resultsSection.style.display = 'flex';
  }

  generateImageUrl(imageNumber) {
    const imageMap = this.getImageIdMap();
    const fileId = imageMap[imageNumber];
    if (fileId) {
      // Primary URL
      return `https://drive.google.com/uc?export=view&id=${fileId}`;
    }
    return `https://via.placeholder.com/600x400/667eea/ffffff?text=Certificate+${imageNumber}`;
  }

  getCandidateUrls(fileId) {
    return [
      `https://drive.google.com/uc?export=view&id=${fileId}`,
      `https://drive.google.com/uc?id=${fileId}`,
      `https://drive.usercontent.google.com/u/0/uc?id=${fileId}&export=download`,
      `https://drive.google.com/thumbnail?id=${fileId}&sz=w2000`,
      `https://lh3.googleusercontent.com/d/${fileId}=w2000`
    ];
  }

  setImageWithFallback(imgEl, urls, index = 0) {
    if (!urls || index >= urls.length) {
      imgEl.src = 'https://via.placeholder.com/600x400/667eea/ffffff?text=Preview+Unavailable';
      return;
    }
    imgEl.onerror = () => this.setImageWithFallback(imgEl, urls, index + 1);
    imgEl.src = urls[index];
  }

  getImageIdMap() {
    return {
      1: "1SdaKCUK-UivHDTUIfBp_8nHL7z3y0vcI",
      2: "1JH0a1HV-y_UUwvnujTK0LSruQEi4516P",
      3: "1UTfx24zHPbMzn87QfcrrwuGXBPP32AeH",
      4: "1fubWdL8LM5qzHO4LIElQfQkpxKLK7BPG",
      5: "1RGTetZBrDEuTqHNWVWlcUNYx-q_jvBHe",
      6: "17nAGM1EmbITjQ504LUiKVAiTiFwa867s",
      7: "1kT71dQhzxOzn8JGvCO01ikrJhojVAIpK",
      8: "1byXyIICG1ovT00eea9s5QkIZ7vMce26t",
      9: "1__HAV4Y9LcCPvuS_febEW5Wuc-JG8-Xa",
      10: "1gL78cUYR3vP0_TbiSBJXRC2hjUiZARPY",
      11: "1bUUbZSfR6O9guWK8sesbFQL2-dINFSBN",
      12: "1dlNh_tBArIRJK11JFuLziRR4w9hA2WA1",
      13: "16l7Th1Cz3cxqAaQ7B1TGfuqAotw7530H",
      14: "1KKiwm-jnXi4_EHR0alKoYwWzVtazkfuv",
      15: "14gowOifboD4eXg4S5XNaDF4HLOXYsJ3j",
      16: "12JZ9HsGKZupvWXdAnFA3zUPDFCa35-tn",
      17: "1bD2q4RVwQ-PqLaCOkBJIOiORqe_cc1i4",
      18: "1HLtaYjIag7HVeGeMQLxXu4xwTPNBubEU",
      19: "1oO3STdqLzdH-mv4m5T0ePk8UUfWsnRqI",
      20: "14MvNLA_SGPuhN25xMp0hPkllK-wjwRPy",
      21: "1SJFASvWSwk-05_hLeYpHyH_Org1xx4yM",
      22: "1mn7NjQtKzH2YhIFXhphD0jktSoorpqrY",
      23: "1lbpFpkOFGbkgWRvfcv4zxOG3Tohrhq75",
      24: "1vlfm2jfnBJ9-7WcSBTQhc-hXK8xrMqP1",
      25: "1f4ePrxp1mjAO28bzxnw9UyP3S-biFsrf",
      26: "1fxV_PHP166bpXf6CWmrXejAkX3NoASJO",
      27: "1XNgK_to4FDzjhZi02FP1Vx9eAPdgYZ4Y",
      28: "1jss8MOqV7WUEvHJunYeDYZz-f5Q4ImSN",
      29: "1b0bq4ynfXxkeh1qfnD4ewvKdV5DnYzXu",
      30: "1CmhYYJGW_ZON7Kp-yr16N8m4RURxv7aK",
      31: "1NKUPWu30mfi3CXI93dwyfS1KSZ5LGSC9",
      32: "1kSSteHRb-EMlGpL0MEys9W4E0pzwQFaQ",
      33: "1nW_x_0EH3RPb0_QECDtDHgViFustkNKJ",
      34: "1Wqd5ShNW8r8SibPTT8zOfr8sfY9lbtrE",
      35: "1vEL99prtuuaT7i7QITIhZfxEaWqaVMZo",
      36: "1lIUSAurnGjVir9_kpGV5IrZu_ZllgwUi",
      37: "1eI5o-_sGD7vsQMLG-TU1dJvEMCS1Lz09",
      38: "1BZKhdKe71i9Wg3PHkLFef2R80HrHmcGt",
      39: "1MKGefJeqDIUTvcKwaG2B7bPMZHaj3Bka",
      40: "1m-dEUb-IIKV3Ncb_0ix9DK6DDWEXrabN",
      41: "1EC1sD3BCI085-atKiEieVpJW0CAqUqae",
      42: "1TF3jahon4OvB-K0gyGxXTopowEeUTFAj",
      43: "19_647aBsifVeHE7dT9-fS4mCTbFaILDg",
      44: "1YirZVid2pWMi4c1dPf1ECpnDEF9ZvgvR",
      45: "1rmPGWP1PLgME7n7axD4DF0DZgBOocoYF",
      46: "1sKHzckgiaCeSkqpASxHoXqk10SnZBV2Z",
      47: "123_YQFNx-eYCJQg4q-p8NuuP1x1GscV8",
      48: "1X3ihuAmTnooQOirErEMUniLz8zOgOGjC",
      49: "19ayrFbjQ_w-ePdwGSTBNEpDU8NZP9GGc",
      50: "17TRB5IzTee9GTurhJrYqJJo8sXpNI8qn",
      51: "1MhEdv9RmGoYtWi5ikspL041YkM5iOv4n",
      52: "1_vle5CKbNUWl5z_WrIfcYw8Fu1sPWtn6",
      53: "1Jrb02Uc-LTnoWrcl_98hziUtVOh44SMC",
      54: "1zWJv_w6jKiug5LUMsvhb0QV0Xpz8klXq",
      55: "12bX244V03FyYn0VZ62KziyM9Zi7pULNn",
      56: "15EeALqwHOpSlpP1zd-A4c64h_mrxmMir",
      57: "1OzbV3OXvOtZxt6fHa8tVdwCioQOOd_bP",
      58: "1KdgFs1tWJrqMzHkY42h85Hn6S6icgD2r",
      59: "1yM_iciZKjfLlcw8A3CIxBYwqGCeUxvZn",
      60: "1dBpAIMJDE9omqEqLgvE3AOF3MSroXaQi",
      61: "1_MGOjorSnjcxH1iiehD4s6YuUjaPp5-U",
      62: "172SfCGws9WZf-ncn1E-XdXa_dzXrcKmT",
      63: "13O9H8m1dw-xUffWy2OThmZN-FGSBL3RN",
      64: "1YrC_SxXbjXHyfHK-FKme9oXEjr-NPNvW",
      65: "13cKRmMKJIG70UqtmJuwqXlUmt6FLwipO",
      66: "1cd382eQIjfj4K6v9YU7oGAsGg5piL9rx",
      67: "1tgAzlm78bRx1VySLF2dCXNwYWxUzt-n6",
      68: "1nQs_YSI6FCtE6-Xm9vbHYUN2SkfMR1iF",
      69: "11LPGWqpzISZC5oizaNJ9J_1Y3vZb1wUw",
      70: "1QDkTfTn7wyzRziOKdGMGKY_3p4TIcGjv",
      71: "1WcYDuv9rJbuyf_ri8Gr6ozbf3gXCt5Ag",
      72: "1XP3Si4tLtALfSIgfV1dF9Sb3aPv8uoWw"
    };
  }

  confirmCertificate() {
    this.hideAllSections();
    const downloadSection = document.getElementById('downloadSection');
    const downloadBtn = document.getElementById('downloadBtn');

    const imageMap = this.getImageIdMap();
    const fileId = imageMap[this.currentCertificate.imageNumber];
    const candidates = fileId ? this.getCandidateUrls(fileId) : [];
    const href = candidates.length > 0 ? candidates[0] : this.generateImageUrl(this.currentCertificate.imageNumber);

    downloadBtn.href = href;
    downloadBtn.download = `${this.currentCertificate.name}_Certificate.png`;
    downloadSection.style.display = 'flex';
  }

  downloadCertificate() {
    // Anchor download attribute handles it
    console.log(`Downloaded certificate for: ${this.currentCertificate?.name}`);
  }

  showNoResults() {
    this.hideAllSections();
    document.getElementById('noResultsSection').style.display = 'flex';
  }

  showSearchSection() {
    this.hideAllSections();
    const input = document.getElementById('nameInput');
    document.getElementById('searchSection').style.display = 'flex';
    input.value = '';
    input.focus();
    this.currentCertificate = null;
  }

  hideAllSections() {
    const sections = ['searchSection','loadingState','resultsSection','downloadSection','noResultsSection'];
    sections.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
  }

  showError(message) {
    alert(message);
    this.showSearchSection();
  }

  debounce(func, wait) {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  }
}

// Initialize after DOM is ready
document.addEventListener('DOMContentLoaded', () => new CertificateApp());
