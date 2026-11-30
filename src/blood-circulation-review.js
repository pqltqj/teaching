export const bloodCirculationReview = {
  "date": "2026-11-30",
  "title": "Blood and Circulation",
  "questions": [
    {
      "question": "Name the three layers of centrifuged blood from top to bottom. Give the approximate percentage of each layer, describe plasma, and identify where the white blood cells are found.",
      "answer": "Top: plasma (about 55%), mostly water with dissolved nutrients, hormones, and wastes. Middle: buffy coat (less than 1%), where white blood cells are found. Bottom: packed red blood cells (about 45%)."
    },
    {
      "question": "A centrifuged blood sample fills 50 mm of a tube. The packed red blood cells fill 22 mm. What is the hematocrit, and what does it measure?",
      "answer": "(22 ÷ 50) × 100 = 44%. Hematocrit is the percentage of the total blood volume occupied by red blood cells."
    },
    {
      "question": "How do the biconcave shape and lack of a nucleus help a mature red blood cell carry oxygen?",
      "answer": "The biconcave shape increases surface area and shortens the distance oxygen must diffuse. The lack of a nucleus leaves more room for hemoglobin, which binds oxygen."
    },
    {
      "question": "How can you tell granulocytes from agranulocytes in a stained blood sample? Name the three granulocyte types and the two agranulocyte types.",
      "answer": "Granulocytes have visible granules and often lobed nuclei. They include neutrophils, eosinophils, and basophils. Agranulocytes lack prominent granules and include lymphocytes and monocytes."
    },
    {
      "question": "Identify each white blood cell by its clue. (a) Several nuclear lobes and rapidly engulfs bacteria. (b) A round nucleus and belongs to a group that includes B cells and T cells. (c) A kidney-shaped nucleus and can become a macrophage.",
      "answer": "(a) Neutrophil. (b) Lymphocyte. (c) Monocyte."
    },
    {
      "question": "Why does the body make more red blood cells after spending time at high altitude? Name the hormone, the organ that releases it, and the tissue that responds.",
      "answer": "At high altitude, the lungs take up less oxygen. The kidneys release more erythropoietin (EPO), which stimulates red bone marrow to make more red blood cells. This increases the blood's oxygen-carrying capacity."
    }
  ]
};

export async function ensureBloodCirculationReview(storage) {
  const marker = 'migration:biology20-blood-circulation-2026-11-30-v1';
  if (await storage.get(marker)) return;

  await storage.transaction(async txn => {
    if (await txn.get(marker)) return;
    const bank = await txn.get('bank');
    const course = bank?.courses.find(course => course.id === 'biology20');
    if (!course) return;

    if (!course.sets.some(set => set.date === bloodCirculationReview.date)) {
      course.sets.push(structuredClone(bloodCirculationReview));
      await txn.put('bank', bank);
      await txn.put('lock:biology20:' + bloodCirculationReview.date, true);
    }
    await txn.put(marker, true);
  });
}
