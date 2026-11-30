export const dnaDiscoveryReview = {
  "date": "2026-12-01",
  "title": "DNA Discovery and Structure",
  "questions": [
    {
      "question": "How is genetic information stored in DNA?",
      "answer": "The order of the nitrogenous bases stores the genetic information."
    },
    {
      "question": "According to the central dogma, what is the usual flow of genetic information?",
      "answer": "DNA → RNA → protein."
    },
    {
      "question": "What did Friedrich Miescher isolate from white blood cell nuclei, and what did he call it?",
      "answer": "He isolated DNA and called it nuclein."
    },
    {
      "question": "In the Hershey–Chase experiment, what would finding radioactive sulfur inside the bacteria instead of radioactive phosphorus have suggested?",
      "answer": "Sulfur labelled the phage’s protein coat. The reversed result would have supported protein as the phage’s genetic material."
    },
    {
      "question": "What technique did Rosalind Franklin use to study DNA?",
      "answer": "X-ray diffraction."
    },
    {
      "question": "How did Photo 51 help Watson and Crick develop their model of DNA?",
      "answer": "Its X-shaped diffraction pattern provided evidence that DNA was helical. That evidence helped them build their double-helix model."
    }
  ]
};

export async function ensureDnaDiscoveryReview(storage) {
  const marker = 'migration:biology30-dna-discovery-2026-12-01-v1';
  if (await storage.get(marker)) return;

  await storage.transaction(async txn => {
    if (await txn.get(marker)) return;
    const bank = await txn.get('bank');
    const course = bank?.courses.find(course => course.id === 'biology30');
    if (!course) return;

    if (!course.sets.some(set => set.date === dnaDiscoveryReview.date)) {
      course.sets.push(structuredClone(dnaDiscoveryReview));
      await txn.put('bank', bank);
      await txn.put('lock:biology30:' + dnaDiscoveryReview.date, true);
    }
    await txn.put(marker, true);
  });
}
