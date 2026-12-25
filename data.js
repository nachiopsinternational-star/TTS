window.FST_DATA = {
  languages: [
    { code: 'en', name: 'English (US/UK)', size: '32 KB', status: 'Compiled' },
    { code: 'kn', name: 'Kannada (with Kanglish)', size: '28 KB', status: 'Compiled' },
    { code: 'hi', name: 'Hindi (with Hinglish)', size: '34 KB', status: 'Compiled' },
    { code: 'ta', name: 'Tamil (with Tanglish)', size: '29 KB', status: 'Compiled' },
    { code: 'te', name: 'Telugu (with Tenglish)', size: '31 KB', status: 'Compiled' }
  ],
  slangDictionaries: {
    en: { 'bro': 'brəʊ', 'macha': 'mʌtʃɑ', 'yaar': 'jɑːr', 'AI': 'eɪ aɪ' },
    kn: { 'macha': 'mʌtʃɑ', 'guru': 'ɡuru', 'chennagiide': 'tʃenːaɡiːde', 're': 're' },
    hi: { 'yaar': 'jɑːr', 'bhai': 'bʱaɪ', 'arre': 'rre', 'mast': 'mʌst' },
    ta: { 'machan': 'matʃaːn', 'nanba': 'nɑnbɑ', 'seri': 'seɾi' },
    te: { 'macha': 'mʌtʃɑ', 'ra': 'ɾɑ', 'baagundi': 'bɑːɡundi' }
  },
  products: [
    {
      id: 'fst-sdk-enterprise',
      name: 'FST Runtime SDK Enterprise License',
      category: 'Software',
      price: 499,
      rating: 5.0,
      description: 'Zero-allocation C++20 FST runtime library with 192+ core thread safety. Includes priority support and custom phonetic rule compiler scripts.'
    },
    {
      id: 'fst-pack-indic',
      name: 'Indic Multilingual FST Pack (5 Languages)',
      category: 'Language Packs',
      price: 199,
      rating: 4.9,
      description: 'Pre-compiled Compressed Sparse Row binary packs for English, Kannada, Hindi, Tamil, and Telugu under 40 KB each.'
    },
    {
      id: 'fst-singing-addon',
      name: 'Singing Synthesis Phoneme Aligner',
      category: 'Addon',
      price: 249,
      rating: 4.8,
      description: 'High-precision stress marker and duration alignment module designed for zero-latency singing voice synthesis engines.'
    },
    {
      id: 'fst-wasm-bundle',
      name: 'WebAssembly Browser Runtime Bundle',
      category: 'Developer',
      price: 149,
      rating: 4.9,
      description: 'Fully optimized WASM build of the FST frontend with zero memory overhead for browser-based speech synthesis applications.'
    }
  ],
  benchmarks: [
    { metric: 'Execution Latency', value: '< 4.2 μs', desc: 'Per sentence on single core' },
    { metric: 'Binary Footprint', value: '< 34 KB', desc: 'Compressed Sparse Row format' },
    { metric: 'Heap Allocations', value: '0 bytes', desc: 'Lock-free stack/cache buffers' },
    { metric: 'Concurrency Scaling', value: '192+ Cores', desc: 'Linear scaling with zero lock contention' }
  ],
  testimonials: [
    {
      quote: 'The FST engine has completely eliminated phoneme lookup lag in our real-time TTS pipeline. Sub-microsecond execution is a game-changer.',
      author: 'Dr. Alistair Vance',
      title: 'Principal Speech Architect, VoiceWave'
    },
    {
      quote: 'Handling code-switched Kanglish and Hinglish sentences without neural network overhead was previously impossible. This pure FST compiler solved it effortlessly.',
      author: 'Priya Sharma',
      title: 'Lead NLP Engineer, IndicVoice'
    },
    {
      quote: 'Zero heap allocations in C++20 means zero garbage collection pauses in our audio streaming engine. Absolute engineering perfection.',
      author: 'Marcus Sterling',
      title: 'CTO, AudioCorp'
    }
  ],
  faqs: [
    {
      q: 'What is a Finite-State Transducer (FST) Text-to-IPA frontend?',
      a: 'An FST is a mathematical state machine that maps input character sequences directly to International Phonetic Alphabet (IPA) strings without heavy neural networks, ensuring deterministic and instantaneous output.'
    },
    {
      q: 'How does the engine maintain a binary size under 40 KB?',
      a: 'We use a Compressed Sparse Row (CSR) representation combined with a fast zero-allocation C++ pre-tokenizer that handles arbitrary numbers, currency, and punctuation algorithmically before FST matching.'
    },
    {
      q: 'Is the C++ runtime truly thread-safe across 192+ cores?',
      a: 'Yes. The .bin files are loaded into read-only memory pointers, enabling lock-free concurrent queries with zero mutex contention across any number of CPU threads.'
    },
    {
      q: 'How are code-switched languages like Kanglish or Hinglish supported?',
      a: 'The offline compiler embeds regional slang dictionaries alongside core phonetic rules, allowing seamless mid-sentence transitions between English and regional Indic scripts.'
    }
  ]
};