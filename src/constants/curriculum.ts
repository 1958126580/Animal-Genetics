/**
 * Animal Genetics Curriculum Data
 *
 * This module contains the complete curriculum content for the Animal Genetics
 * learning application. It includes topics, modules, lessons, and quizzes
 * organized in a hierarchical structure for progressive learning.
 *
 * The curriculum is designed based on standard undergraduate Animal Genetics
 * courses from top universities and covers fundamental to advanced concepts.
 *
 * @module constants/curriculum
 * @description Complete Animal Genetics curriculum content
 */

import { Topic, LearningModule, Lesson, Quiz, Question, Achievement } from '../types';
import { COLORS } from './theme';

// ============================================================================
// TOPICS - Major curriculum areas
// ============================================================================

/**
 * Main curriculum topics organized by complexity and prerequisites.
 * Each topic contains multiple learning modules for in-depth coverage.
 */
export const TOPICS: Topic[] = [
  {
    id: 'topic-mendelian',
    title: 'Mendelian Genetics',
    description: 'Master the fundamental principles of heredity discovered by Gregor Mendel, including inheritance patterns and genetic crosses.',
    icon: 'dna',
    color: COLORS.topics.mendelianGenetics,
    moduleIds: ['mod-mendel-basics', 'mod-mendel-advanced', 'mod-pedigree'],
    estimatedHours: 12,
    prerequisites: [],
    order: 1,
  },
  {
    id: 'topic-molecular',
    title: 'Molecular Genetics',
    description: 'Explore the molecular basis of heredity including DNA structure, replication, gene expression, and regulation.',
    icon: 'atom',
    color: COLORS.topics.molecularGenetics,
    moduleIds: ['mod-dna-structure', 'mod-gene-expression', 'mod-mutations'],
    estimatedHours: 15,
    prerequisites: ['topic-mendelian'],
    order: 2,
  },
  {
    id: 'topic-population',
    title: 'Population Genetics',
    description: 'Study genetic variation within and between populations, Hardy-Weinberg equilibrium, and evolutionary forces.',
    icon: 'users',
    color: COLORS.topics.populationGenetics,
    moduleIds: ['mod-hardy-weinberg', 'mod-genetic-drift', 'mod-selection'],
    estimatedHours: 14,
    prerequisites: ['topic-mendelian'],
    order: 3,
  },
  {
    id: 'topic-quantitative',
    title: 'Quantitative Genetics',
    description: 'Learn about polygenic inheritance, heritability, and statistical methods for analyzing complex traits.',
    icon: 'chart-line',
    color: COLORS.topics.quantitativeGenetics,
    moduleIds: ['mod-polygenic', 'mod-heritability', 'mod-breeding-values'],
    estimatedHours: 16,
    prerequisites: ['topic-mendelian', 'topic-population'],
    order: 4,
  },
  {
    id: 'topic-genomics',
    title: 'Genomics & Bioinformatics',
    description: 'Discover modern genomic technologies, genome sequencing, and computational analysis methods.',
    icon: 'microchip',
    color: COLORS.topics.genomics,
    moduleIds: ['mod-genome-sequencing', 'mod-gwas', 'mod-genomic-selection'],
    estimatedHours: 18,
    prerequisites: ['topic-molecular', 'topic-quantitative'],
    order: 5,
  },
  {
    id: 'topic-breeding',
    title: 'Animal Breeding',
    description: 'Apply genetic principles to improve livestock through selection, mating systems, and breeding programs.',
    icon: 'paw',
    color: COLORS.topics.animalBreeding,
    moduleIds: ['mod-selection-methods', 'mod-mating-systems', 'mod-breeding-programs'],
    estimatedHours: 14,
    prerequisites: ['topic-quantitative'],
    order: 6,
  },
  {
    id: 'topic-diseases',
    title: 'Genetic Diseases',
    description: 'Understand inherited diseases in animals, their molecular basis, and strategies for control and elimination.',
    icon: 'heartbeat',
    color: COLORS.topics.geneticDiseases,
    moduleIds: ['mod-inherited-diseases', 'mod-genetic-testing', 'mod-disease-control'],
    estimatedHours: 12,
    prerequisites: ['topic-molecular'],
    order: 7,
  },
  {
    id: 'topic-biotech',
    title: 'Reproductive Biotechnology',
    description: 'Explore advanced reproductive technologies including AI, embryo transfer, cloning, and gene editing.',
    icon: 'flask',
    color: COLORS.topics.biotechnology,
    moduleIds: ['mod-art', 'mod-cloning', 'mod-gene-editing'],
    estimatedHours: 15,
    prerequisites: ['topic-molecular', 'topic-breeding'],
    order: 8,
  },
];

// ============================================================================
// LEARNING MODULES
// ============================================================================

/**
 * Detailed learning modules within each topic.
 * Modules contain lessons, learning objectives, and assessments.
 */
export const MODULES: LearningModule[] = [
  // Mendelian Genetics Modules
  {
    id: 'mod-mendel-basics',
    topicId: 'topic-mendelian',
    title: 'Fundamentals of Mendelian Inheritance',
    description: 'Learn the basic principles of Mendelian genetics including the laws of segregation and independent assortment.',
    difficulty: 'beginner',
    estimatedMinutes: 90,
    xpReward: 150,
    lessonIds: ['les-mendel-history', 'les-segregation', 'les-independent', 'les-monohybrid'],
    quizId: 'quiz-mendel-basics',
    prerequisites: [],
    keywords: ['mendel', 'segregation', 'dominance', 'recessive', 'allele', 'genotype', 'phenotype'],
    order: 1,
  },
  {
    id: 'mod-mendel-advanced',
    topicId: 'topic-mendelian',
    title: 'Complex Inheritance Patterns',
    description: 'Explore inheritance patterns beyond simple Mendelian genetics including incomplete dominance, codominance, and epistasis.',
    difficulty: 'intermediate',
    estimatedMinutes: 120,
    xpReward: 200,
    lessonIds: ['les-incomplete-dom', 'les-codominance', 'les-epistasis', 'les-pleiotropy'],
    quizId: 'quiz-mendel-advanced',
    prerequisites: ['mod-mendel-basics'],
    keywords: ['incomplete dominance', 'codominance', 'epistasis', 'pleiotropy', 'linkage'],
    order: 2,
  },
  {
    id: 'mod-pedigree',
    topicId: 'topic-mendelian',
    title: 'Pedigree Analysis',
    description: 'Master the skills of constructing and analyzing pedigrees to trace inheritance patterns across generations.',
    difficulty: 'intermediate',
    estimatedMinutes: 100,
    xpReward: 175,
    lessonIds: ['les-pedigree-symbols', 'les-pedigree-patterns', 'les-probability', 'les-pedigree-practice'],
    quizId: 'quiz-pedigree',
    prerequisites: ['mod-mendel-basics'],
    keywords: ['pedigree', 'autosomal', 'sex-linked', 'carrier', 'probability'],
    order: 3,
  },

  // Molecular Genetics Modules
  {
    id: 'mod-dna-structure',
    topicId: 'topic-molecular',
    title: 'DNA Structure and Replication',
    description: 'Understand the molecular structure of DNA and the mechanisms of DNA replication in animal cells.',
    difficulty: 'intermediate',
    estimatedMinutes: 110,
    xpReward: 185,
    lessonIds: ['les-dna-discovery', 'les-double-helix', 'les-replication-mechanism', 'les-replication-enzymes'],
    quizId: 'quiz-dna-structure',
    prerequisites: ['mod-mendel-basics'],
    keywords: ['DNA', 'nucleotide', 'double helix', 'replication', 'polymerase'],
    order: 1,
  },
  {
    id: 'mod-gene-expression',
    topicId: 'topic-molecular',
    title: 'Gene Expression',
    description: 'Learn how genetic information flows from DNA to RNA to protein through transcription and translation.',
    difficulty: 'intermediate',
    estimatedMinutes: 130,
    xpReward: 210,
    lessonIds: ['les-central-dogma', 'les-transcription', 'les-translation', 'les-gene-regulation'],
    quizId: 'quiz-gene-expression',
    prerequisites: ['mod-dna-structure'],
    keywords: ['transcription', 'translation', 'mRNA', 'codon', 'ribosome', 'promoter'],
    order: 2,
  },
  {
    id: 'mod-mutations',
    topicId: 'topic-molecular',
    title: 'Mutations and DNA Repair',
    description: 'Study the types of genetic mutations, their causes, effects, and cellular repair mechanisms.',
    difficulty: 'advanced',
    estimatedMinutes: 100,
    xpReward: 175,
    lessonIds: ['les-mutation-types', 'les-mutagens', 'les-repair-mechanisms', 'les-mutation-effects'],
    quizId: 'quiz-mutations',
    prerequisites: ['mod-gene-expression'],
    keywords: ['mutation', 'point mutation', 'frameshift', 'mutagen', 'DNA repair'],
    order: 3,
  },

  // Population Genetics Modules
  {
    id: 'mod-hardy-weinberg',
    topicId: 'topic-population',
    title: 'Hardy-Weinberg Equilibrium',
    description: 'Master the Hardy-Weinberg principle and learn to calculate allele and genotype frequencies.',
    difficulty: 'intermediate',
    estimatedMinutes: 90,
    xpReward: 160,
    lessonIds: ['les-hw-principle', 'les-hw-calculations', 'les-hw-assumptions', 'les-hw-applications'],
    quizId: 'quiz-hardy-weinberg',
    prerequisites: ['mod-mendel-basics'],
    keywords: ['Hardy-Weinberg', 'allele frequency', 'genotype frequency', 'equilibrium'],
    order: 1,
  },
  {
    id: 'mod-genetic-drift',
    topicId: 'topic-population',
    title: 'Genetic Drift and Gene Flow',
    description: 'Understand random changes in allele frequencies and the effects of migration on populations.',
    difficulty: 'advanced',
    estimatedMinutes: 100,
    xpReward: 175,
    lessonIds: ['les-genetic-drift', 'les-bottleneck', 'les-founder-effect', 'les-gene-flow'],
    quizId: 'quiz-genetic-drift',
    prerequisites: ['mod-hardy-weinberg'],
    keywords: ['genetic drift', 'bottleneck', 'founder effect', 'gene flow', 'migration'],
    order: 2,
  },
  {
    id: 'mod-selection',
    topicId: 'topic-population',
    title: 'Natural and Artificial Selection',
    description: 'Learn about selection pressures and their effects on allele frequencies in animal populations.',
    difficulty: 'advanced',
    estimatedMinutes: 120,
    xpReward: 200,
    lessonIds: ['les-natural-selection', 'les-selection-types', 'les-fitness', 'les-artificial-selection'],
    quizId: 'quiz-selection',
    prerequisites: ['mod-hardy-weinberg'],
    keywords: ['selection', 'fitness', 'adaptation', 'directional selection', 'stabilizing'],
    order: 3,
  },

  // Quantitative Genetics Modules
  {
    id: 'mod-polygenic',
    topicId: 'topic-quantitative',
    title: 'Polygenic Inheritance',
    description: 'Explore how multiple genes contribute to continuous variation in quantitative traits.',
    difficulty: 'advanced',
    estimatedMinutes: 110,
    xpReward: 185,
    lessonIds: ['les-polygenic-intro', 'les-continuous-variation', 'les-threshold-traits', 'les-qtl'],
    quizId: 'quiz-polygenic',
    prerequisites: ['mod-mendel-advanced', 'mod-selection'],
    keywords: ['polygenic', 'quantitative trait', 'continuous variation', 'QTL'],
    order: 1,
  },
  {
    id: 'mod-heritability',
    topicId: 'topic-quantitative',
    title: 'Heritability and Variance Components',
    description: 'Learn to partition phenotypic variance into genetic and environmental components.',
    difficulty: 'advanced',
    estimatedMinutes: 130,
    xpReward: 220,
    lessonIds: ['les-heritability-concept', 'les-variance-components', 'les-heritability-estimation', 'les-genetic-correlations'],
    quizId: 'quiz-heritability',
    prerequisites: ['mod-polygenic'],
    keywords: ['heritability', 'variance', 'additive', 'dominance', 'epistatic'],
    order: 2,
  },
  {
    id: 'mod-breeding-values',
    topicId: 'topic-quantitative',
    title: 'Breeding Values and Selection',
    description: 'Understand breeding value estimation and its application in animal improvement programs.',
    difficulty: 'expert',
    estimatedMinutes: 140,
    xpReward: 250,
    lessonIds: ['les-breeding-value-concept', 'les-ebv-estimation', 'les-blup', 'les-selection-response'],
    quizId: 'quiz-breeding-values',
    prerequisites: ['mod-heritability'],
    keywords: ['breeding value', 'EBV', 'BLUP', 'selection response', 'genetic gain'],
    order: 3,
  },

  // Genomics Modules
  {
    id: 'mod-genome-sequencing',
    topicId: 'topic-genomics',
    title: 'Genome Sequencing Technologies',
    description: 'Explore modern DNA sequencing technologies and their applications in animal genomics.',
    difficulty: 'advanced',
    estimatedMinutes: 120,
    xpReward: 200,
    lessonIds: ['les-sequencing-history', 'les-ngs-technologies', 'les-genome-assembly', 'les-annotation'],
    quizId: 'quiz-genome-sequencing',
    prerequisites: ['mod-dna-structure', 'mod-mutations'],
    keywords: ['sequencing', 'NGS', 'genome assembly', 'annotation', 'bioinformatics'],
    order: 1,
  },
  {
    id: 'mod-gwas',
    topicId: 'topic-genomics',
    title: 'Genome-Wide Association Studies',
    description: 'Learn to identify genetic variants associated with traits using GWAS methodology.',
    difficulty: 'expert',
    estimatedMinutes: 150,
    xpReward: 275,
    lessonIds: ['les-gwas-principles', 'les-snp-markers', 'les-gwas-analysis', 'les-gwas-interpretation'],
    quizId: 'quiz-gwas',
    prerequisites: ['mod-genome-sequencing', 'mod-polygenic'],
    keywords: ['GWAS', 'SNP', 'association', 'Manhattan plot', 'p-value'],
    order: 2,
  },
  {
    id: 'mod-genomic-selection',
    topicId: 'topic-genomics',
    title: 'Genomic Selection',
    description: 'Master the use of genome-wide markers for predicting breeding values and accelerating genetic gain.',
    difficulty: 'expert',
    estimatedMinutes: 140,
    xpReward: 260,
    lessonIds: ['les-gs-concept', 'les-gblup', 'les-reference-population', 'les-gs-implementation'],
    quizId: 'quiz-genomic-selection',
    prerequisites: ['mod-gwas', 'mod-breeding-values'],
    keywords: ['genomic selection', 'GBLUP', 'GEBV', 'reference population', 'accuracy'],
    order: 3,
  },

  // Animal Breeding Modules
  {
    id: 'mod-selection-methods',
    topicId: 'topic-breeding',
    title: 'Selection Methods in Animal Breeding',
    description: 'Learn various selection strategies including individual, family, and within-family selection.',
    difficulty: 'advanced',
    estimatedMinutes: 110,
    xpReward: 190,
    lessonIds: ['les-individual-selection', 'les-family-selection', 'les-progeny-testing', 'les-selection-indices'],
    quizId: 'quiz-selection-methods',
    prerequisites: ['mod-breeding-values'],
    keywords: ['selection', 'progeny testing', 'selection index', 'truncation'],
    order: 1,
  },
  {
    id: 'mod-mating-systems',
    topicId: 'topic-breeding',
    title: 'Mating Systems',
    description: 'Understand different mating systems and their genetic consequences in livestock populations.',
    difficulty: 'advanced',
    estimatedMinutes: 100,
    xpReward: 175,
    lessonIds: ['les-inbreeding', 'les-crossbreeding', 'les-heterosis', 'les-mating-designs'],
    quizId: 'quiz-mating-systems',
    prerequisites: ['mod-selection-methods'],
    keywords: ['inbreeding', 'crossbreeding', 'heterosis', 'hybrid vigor', 'F coefficient'],
    order: 2,
  },
  {
    id: 'mod-breeding-programs',
    topicId: 'topic-breeding',
    title: 'Breeding Program Design',
    description: 'Design effective breeding programs for different livestock species and production goals.',
    difficulty: 'expert',
    estimatedMinutes: 130,
    xpReward: 240,
    lessonIds: ['les-breeding-objectives', 'les-program-structure', 'les-genetic-improvement', 'les-case-studies'],
    quizId: 'quiz-breeding-programs',
    prerequisites: ['mod-mating-systems'],
    keywords: ['breeding program', 'breeding objective', 'genetic improvement', 'nucleus'],
    order: 3,
  },

  // Genetic Diseases Modules
  {
    id: 'mod-inherited-diseases',
    topicId: 'topic-diseases',
    title: 'Inherited Diseases in Animals',
    description: 'Study common genetic diseases in livestock and companion animals, their inheritance and pathology.',
    difficulty: 'intermediate',
    estimatedMinutes: 100,
    xpReward: 175,
    lessonIds: ['les-disease-intro', 'les-simple-inherited', 'les-complex-diseases', 'les-species-diseases'],
    quizId: 'quiz-inherited-diseases',
    prerequisites: ['mod-gene-expression'],
    keywords: ['genetic disease', 'inherited disorder', 'single gene', 'complex disease'],
    order: 1,
  },
  {
    id: 'mod-genetic-testing',
    topicId: 'topic-diseases',
    title: 'Genetic Testing and Diagnostics',
    description: 'Learn molecular techniques for diagnosing genetic diseases and identifying carriers.',
    difficulty: 'advanced',
    estimatedMinutes: 110,
    xpReward: 190,
    lessonIds: ['les-pcr-testing', 'les-sequencing-diagnosis', 'les-marker-testing', 'les-test-interpretation'],
    quizId: 'quiz-genetic-testing',
    prerequisites: ['mod-inherited-diseases'],
    keywords: ['genetic testing', 'PCR', 'carrier testing', 'diagnostic', 'marker'],
    order: 2,
  },
  {
    id: 'mod-disease-control',
    topicId: 'topic-diseases',
    title: 'Controlling Genetic Diseases',
    description: 'Develop strategies for reducing the frequency of genetic diseases in animal populations.',
    difficulty: 'advanced',
    estimatedMinutes: 90,
    xpReward: 160,
    lessonIds: ['les-control-strategies', 'les-test-and-cull', 'les-carrier-management', 'les-eradication'],
    quizId: 'quiz-disease-control',
    prerequisites: ['mod-genetic-testing'],
    keywords: ['disease control', 'eradication', 'carrier', 'breeding strategy'],
    order: 3,
  },

  // Biotechnology Modules
  {
    id: 'mod-art',
    topicId: 'topic-biotech',
    title: 'Assisted Reproductive Technologies',
    description: 'Explore AI, embryo transfer, IVF, and other reproductive technologies in animal breeding.',
    difficulty: 'advanced',
    estimatedMinutes: 120,
    xpReward: 200,
    lessonIds: ['les-artificial-insemination', 'les-embryo-transfer', 'les-ivf', 'les-sexed-semen'],
    quizId: 'quiz-art',
    prerequisites: ['mod-selection-methods'],
    keywords: ['AI', 'embryo transfer', 'IVF', 'cryopreservation', 'sexed semen'],
    order: 1,
  },
  {
    id: 'mod-cloning',
    topicId: 'topic-biotech',
    title: 'Animal Cloning',
    description: 'Understand the science of animal cloning, its applications, and ethical considerations.',
    difficulty: 'advanced',
    estimatedMinutes: 100,
    xpReward: 175,
    lessonIds: ['les-scnt', 'les-cloning-procedure', 'les-cloning-applications', 'les-cloning-ethics'],
    quizId: 'quiz-cloning',
    prerequisites: ['mod-art'],
    keywords: ['cloning', 'SCNT', 'nuclear transfer', 'reprogramming', 'Dolly'],
    order: 2,
  },
  {
    id: 'mod-gene-editing',
    topicId: 'topic-biotech',
    title: 'Gene Editing in Animals',
    description: 'Learn about CRISPR and other gene editing technologies and their applications in animals.',
    difficulty: 'expert',
    estimatedMinutes: 140,
    xpReward: 260,
    lessonIds: ['les-gene-editing-intro', 'les-crispr-mechanism', 'les-editing-applications', 'les-editing-ethics'],
    quizId: 'quiz-gene-editing',
    prerequisites: ['mod-cloning', 'mod-mutations'],
    keywords: ['gene editing', 'CRISPR', 'Cas9', 'transgenic', 'knockout'],
    order: 3,
  },
];

// ============================================================================
// LESSONS
// ============================================================================

/**
 * Individual lessons with detailed content.
 * Each lesson covers a specific concept with learning objectives and key takeaways.
 */
export const LESSONS: Lesson[] = [
  // Mendelian Genetics - Basics
  {
    id: 'les-mendel-history',
    moduleId: 'mod-mendel-basics',
    title: 'The History of Genetics: Mendel\'s Discoveries',
    contentType: 'lesson',
    content: `# The History of Genetics: Mendel's Discoveries

## Introduction

The science of genetics began with the work of **Gregor Johann Mendel** (1822-1884), an Augustinian friar who conducted groundbreaking experiments on pea plants in the monastery garden at Brno (now in the Czech Republic).

## Mendel's Experimental Approach

Mendel chose the garden pea (*Pisum sativum*) for his experiments because:

1. **Easy to cultivate** - Peas grow quickly and produce many offspring
2. **Controlled pollination** - Flowers can be self-pollinated or cross-pollinated
3. **Distinct traits** - Clear, contrasting characteristics that are easy to observe
4. **True-breeding varieties** - Pure lines available for each trait

### The Seven Traits Mendel Studied

| Trait | Dominant | Recessive |
|-------|----------|-----------|
| Seed shape | Round | Wrinkled |
| Seed color | Yellow | Green |
| Pod shape | Inflated | Constricted |
| Pod color | Green | Yellow |
| Flower color | Purple | White |
| Flower position | Axial | Terminal |
| Plant height | Tall | Dwarf |

## Key Experimental Design Features

Mendel's success came from his **quantitative approach**:

- Counted and recorded all offspring
- Used large sample sizes (often thousands of plants)
- Applied statistical analysis to results
- Conducted experiments over multiple generations

## Historical Context

Mendel presented his work to the Natural Science Society in Brno in 1865 and published "Experiments on Plant Hybridization" in 1866. Tragically, his work was largely ignored until 1900, when three scientists independently rediscovered his principles.

## Impact on Modern Genetics

Mendel's work established genetics as a quantitative science and introduced key concepts still used today:

- The concept of discrete hereditary units (now called **genes**)
- Mathematical ratios in inheritance
- The importance of controlled breeding experiments

> "Mendel was the first to fully appreciate that heredity operates according to mathematical laws."

## Summary

Mendel's careful experiments and mathematical analysis laid the foundation for modern genetics, earning him the title "Father of Genetics."`,
    estimatedMinutes: 15,
    xpReward: 25,
    learningObjectives: [
      'Explain why Mendel chose pea plants for his experiments',
      'Describe the seven traits Mendel studied',
      'Recognize the importance of Mendel\'s quantitative approach',
      'Understand why Mendel\'s work was initially overlooked',
    ],
    keyConcepts: [
      'Gregor Mendel - Father of Genetics',
      'Pea plant experiments (1856-1863)',
      'Quantitative analysis of inheritance',
      'Seven contrasting traits studied',
    ],
    order: 1,
  },
  {
    id: 'les-segregation',
    moduleId: 'mod-mendel-basics',
    title: 'The Law of Segregation',
    contentType: 'lesson',
    content: `# The Law of Segregation

## Introduction

Mendel's **First Law**, the Law of Segregation, describes how alleles separate during gamete formation. This fundamental principle explains the inheritance patterns observed in his pea plant experiments.

## Statement of the Law

> **The Law of Segregation**: During gamete formation, the two alleles for a gene separate (segregate) from each other, so that each gamete carries only one allele for each gene.

## Understanding Alleles

**Alleles** are different versions of the same gene. For any gene:

- Organisms typically have **two alleles** (one from each parent)
- Alleles can be **dominant** (expressed when present) or **recessive** (only expressed when homozygous)
- We use letters to represent alleles: uppercase for dominant (A), lowercase for recessive (a)

## Genotype vs Phenotype

| Term | Definition | Example |
|------|------------|---------|
| **Genotype** | The genetic makeup of an organism | AA, Aa, or aa |
| **Phenotype** | The observable characteristics | Tall or dwarf |
| **Homozygous** | Two identical alleles | AA or aa |
| **Heterozygous** | Two different alleles | Aa |

## Monohybrid Cross Example

Consider a cross between a homozygous tall plant (TT) and a homozygous dwarf plant (tt):

**P Generation (Parents):**
- Tall plant: TT
- Dwarf plant: tt

**F1 Generation:**
- All offspring are Tt (heterozygous tall)
- Phenotype: All tall (3:0 ratio... but wait!)

**F2 Generation (F1 × F1):**
\`\`\`
        T       t
    ┌───────┬───────┐
T   │  TT   │  Tt   │
    ├───────┼───────┤
t   │  Tt   │  tt   │
    └───────┴───────┘
\`\`\`

- **Genotype ratio**: 1 TT : 2 Tt : 1 tt
- **Phenotype ratio**: 3 tall : 1 dwarf

## Molecular Basis of Segregation

We now know that segregation occurs because:

1. Chromosomes come in **homologous pairs**
2. During **meiosis I**, homologous chromosomes separate
3. Each gamete receives only **one chromosome** from each pair
4. Therefore, each gamete carries only **one allele** for each gene

## Practical Significance

The Law of Segregation is crucial for:

- Predicting offspring ratios in breeding programs
- Understanding genetic disease inheritance
- Genetic counseling and risk assessment
- Conservation genetics

## Summary

The Law of Segregation explains that alleles separate during gamete formation, resulting in predictable inheritance ratios when organisms reproduce.`,
    estimatedMinutes: 20,
    xpReward: 35,
    learningObjectives: [
      'State Mendel\'s First Law (Law of Segregation)',
      'Distinguish between genotype and phenotype',
      'Explain the difference between homozygous and heterozygous',
      'Predict offspring ratios in a monohybrid cross',
      'Connect segregation to meiosis',
    ],
    keyConcepts: [
      'Alleles separate during gamete formation',
      'Each gamete carries one allele per gene',
      'Genotype vs phenotype distinction',
      'Homozygous and heterozygous states',
      '3:1 phenotype ratio in F2',
    ],
    order: 2,
  },
  {
    id: 'les-independent',
    moduleId: 'mod-mendel-basics',
    title: 'The Law of Independent Assortment',
    contentType: 'lesson',
    content: `# The Law of Independent Assortment

## Introduction

Mendel's **Second Law**, the Law of Independent Assortment, describes how alleles for different genes are inherited independently of each other. This law was discovered through dihybrid crosses involving two traits.

## Statement of the Law

> **The Law of Independent Assortment**: Alleles for different genes assort independently of one another during gamete formation.

**Important caveat**: This law applies to genes on **different chromosomes** or genes that are **far apart** on the same chromosome.

## Dihybrid Cross Example

Consider a cross involving two traits:
- Seed shape: Round (R) is dominant to wrinkled (r)
- Seed color: Yellow (Y) is dominant to green (y)

**P Generation:**
- Round, Yellow (RRYY) × Wrinkled, Green (rryy)

**F1 Generation:**
- All RrYy (Round, Yellow)

**F2 Generation (F1 × F1):**

Each parent can produce four types of gametes: RY, Ry, rY, ry

\`\`\`
           RY      Ry      rY      ry
        ┌───────┬───────┬───────┬───────┐
   RY   │ RRYY  │ RRYy  │ RrYY  │ RrYy  │
        ├───────┼───────┼───────┼───────┤
   Ry   │ RRYy  │ RRyy  │ RrYy  │ Rryy  │
        ├───────┼───────┼───────┼───────┤
   rY   │ RrYY  │ RrYy  │ rrYY  │ rrYy  │
        ├───────┼───────┼───────┼───────┤
   ry   │ RrYy  │ Rryy  │ rrYy  │ rryy  │
        └───────┴───────┴───────┴───────┘
\`\`\`

## F2 Phenotype Ratios

| Phenotype | Genotypes | Count | Ratio |
|-----------|-----------|-------|-------|
| Round, Yellow | RRYY, RRYy, RrYY, RrYy | 9 | 9 |
| Round, Green | RRyy, Rryy | 3 | 3 |
| Wrinkled, Yellow | rrYY, rrYy | 3 | 3 |
| Wrinkled, Green | rryy | 1 | 1 |

**Classic 9:3:3:1 ratio**

## Calculating Gamete Types

For a dihybrid cross, use the **FOIL method** or **branch diagram**:

\`\`\`
From RrYy:
                ┌── Y (1/2) → RY (1/4)
    ┌── R (1/2)─┤
    │           └── y (1/2) → Ry (1/4)
Rr ─┤
    │           ┌── Y (1/2) → rY (1/4)
    └── r (1/2)─┤
                └── y (1/2) → ry (1/4)
\`\`\`

## Molecular Basis

Independent assortment occurs because:

1. Different gene pairs are located on **different chromosomes**
2. During **metaphase I** of meiosis, chromosomes align **randomly**
3. Each homologous pair orients **independently**
4. This creates 2^n possible gamete combinations (n = number of chromosome pairs)

## Exceptions: Linked Genes

Genes on the **same chromosome** may not assort independently:
- They tend to be inherited together (**linkage**)
- **Recombination** (crossing over) can separate linked genes
- The closer genes are, the less likely recombination occurs

## Application in Animal Breeding

Understanding independent assortment helps breeders:
- Predict phenotype ratios for multiple traits
- Design crosses to combine desirable traits
- Account for linkage when genes are on the same chromosome

## Summary

The Law of Independent Assortment states that genes on different chromosomes are inherited independently, producing characteristic 9:3:3:1 ratios in dihybrid F2 generations.`,
    estimatedMinutes: 25,
    xpReward: 40,
    learningObjectives: [
      'State Mendel\'s Second Law (Law of Independent Assortment)',
      'Predict gamete types from a dihybrid genotype',
      'Calculate phenotype ratios in a dihybrid cross',
      'Explain the molecular basis of independent assortment',
      'Recognize when genes may not assort independently (linkage)',
    ],
    keyConcepts: [
      'Genes on different chromosomes assort independently',
      '9:3:3:1 phenotype ratio in dihybrid F2',
      'Random orientation of chromosome pairs in meiosis',
      'Linked genes as an exception',
      '2^n gamete types for n heterozygous gene pairs',
    ],
    order: 3,
  },
  {
    id: 'les-monohybrid',
    moduleId: 'mod-mendel-basics',
    title: 'Solving Monohybrid Cross Problems',
    contentType: 'interactive',
    content: `# Solving Monohybrid Cross Problems

## Introduction

This interactive lesson will help you master solving monohybrid cross problems using Punnett squares and probability calculations.

## Step-by-Step Problem Solving

### Step 1: Identify the Cross
- Determine the genotypes of the parents
- Identify which allele is dominant

### Step 2: Determine Gametes
- Each parent produces gametes containing one allele
- Homozygous parents: one type of gamete
- Heterozygous parents: two types of gametes (1:1 ratio)

### Step 3: Set Up Punnett Square
- Place one parent's gametes across the top
- Place other parent's gametes down the side
- Fill in each cell by combining alleles

### Step 4: Analyze Results
- Count genotype combinations
- Determine phenotype ratios

## Practice Example

**Problem**: In cattle, black coat (B) is dominant to red coat (b). Cross two heterozygous black cattle.

**Solution**:
1. Parents: Bb × Bb
2. Gametes: B and b from each parent
3. Punnett Square:
\`\`\`
        B       b
    ┌───────┬───────┐
B   │  BB   │  Bb   │
    ├───────┼───────┤
b   │  Bb   │  bb   │
    └───────┴───────┘
\`\`\`
4. Results:
   - Genotypes: 1 BB : 2 Bb : 1 bb
   - Phenotypes: 3 Black : 1 Red

## Using Probability

For quick calculations without Punnett squares:

- **Multiplication rule**: Probability of independent events occurring together = product of individual probabilities
- **Addition rule**: Probability of either event = sum of individual probabilities

**Example**: What's the probability of getting a black calf from Bb × Bb?
- P(BB) = 1/2 × 1/2 = 1/4
- P(Bb) = 2 × (1/2 × 1/2) = 1/2
- P(Black) = P(BB) + P(Bb) = 1/4 + 1/2 = 3/4

## Common Problem Types

1. **Both parents known**: Use standard Punnett square
2. **One parent unknown**: Test cross with homozygous recessive
3. **Offspring ratios given**: Work backwards to determine parent genotypes

## Tips for Success

✓ Always define your allele symbols first
✓ Check if the trait shows complete dominance
✓ Remember: capital letter = dominant allele
✓ Verify your ratios add up correctly
✓ Practice with real animal examples

## Summary

Monohybrid crosses can be solved systematically using Punnett squares or probability calculations. Practice is essential for mastery!`,
    interactiveId: 'interactive-monohybrid',
    estimatedMinutes: 30,
    xpReward: 50,
    learningObjectives: [
      'Set up and complete a Punnett square for monohybrid crosses',
      'Calculate genotype and phenotype ratios',
      'Apply probability rules to genetics problems',
      'Solve various types of monohybrid cross problems',
    ],
    keyConcepts: [
      'Punnett square methodology',
      'Multiplication and addition probability rules',
      'Test cross to determine unknown genotype',
      'Systematic problem-solving approach',
    ],
    order: 4,
  },
];

// ============================================================================
// QUIZZES
// ============================================================================

/**
 * Assessment quizzes for each learning module.
 * Include various question types to test understanding.
 */
export const QUIZZES: Quiz[] = [
  {
    id: 'quiz-mendel-basics',
    moduleId: 'mod-mendel-basics',
    title: 'Mendelian Genetics Fundamentals Quiz',
    description: 'Test your understanding of basic Mendelian genetics concepts including inheritance patterns and genetic terminology.',
    questions: [
      {
        id: 'q1-mendel-basics',
        type: 'multiple_choice',
        text: 'What is the phenotype ratio expected in the F2 generation of a monohybrid cross between two heterozygous individuals?',
        options: [
          { id: 'q1-a', text: '1:1' },
          { id: 'q1-b', text: '1:2:1' },
          { id: 'q1-c', text: '3:1' },
          { id: 'q1-d', text: '9:3:3:1' },
        ],
        correctAnswerIds: ['q1-c'],
        explanation: 'A monohybrid cross between heterozygotes (Aa × Aa) produces a 3:1 phenotype ratio (3 dominant : 1 recessive). The genotype ratio is 1:2:1 (1 AA : 2 Aa : 1 aa).',
        difficulty: 'beginner',
        points: 10,
      },
      {
        id: 'q2-mendel-basics',
        type: 'multiple_choice',
        text: 'Which term describes an organism with two identical alleles for a particular gene?',
        options: [
          { id: 'q2-a', text: 'Heterozygous' },
          { id: 'q2-b', text: 'Homozygous' },
          { id: 'q2-c', text: 'Hemizygous' },
          { id: 'q2-d', text: 'Polyploid' },
        ],
        correctAnswerIds: ['q2-b'],
        explanation: 'Homozygous means having two identical alleles (AA or aa). Heterozygous means having two different alleles (Aa).',
        difficulty: 'beginner',
        points: 10,
      },
      {
        id: 'q3-mendel-basics',
        type: 'multiple_choice',
        text: 'In cattle, polled (hornless, P) is dominant to horned (p). What percentage of offspring would be horned if a heterozygous polled bull is crossed with a horned cow?',
        options: [
          { id: 'q3-a', text: '0%' },
          { id: 'q3-b', text: '25%' },
          { id: 'q3-c', text: '50%' },
          { id: 'q3-d', text: '75%' },
        ],
        correctAnswerIds: ['q3-c'],
        explanation: 'Pp × pp produces 50% Pp (polled) and 50% pp (horned). This is a testcross that reveals the heterozygous parent produces equal numbers of each allele.',
        difficulty: 'intermediate',
        points: 15,
        hint: 'Try setting up a Punnett square with Pp and pp.',
      },
      {
        id: 'q4-mendel-basics',
        type: 'true_false',
        text: 'According to the Law of Segregation, alleles for different genes separate independently during gamete formation.',
        options: [
          { id: 'q4-true', text: 'True' },
          { id: 'q4-false', text: 'False' },
        ],
        correctAnswerIds: ['q4-false'],
        explanation: 'This statement describes the Law of Independent Assortment, not Segregation. The Law of Segregation states that the two alleles for a single gene separate during gamete formation.',
        difficulty: 'intermediate',
        points: 10,
      },
      {
        id: 'q5-mendel-basics',
        type: 'multiple_choice',
        text: 'A dihybrid cross (AaBb × AaBb) produces what phenotype ratio in the F2 generation?',
        options: [
          { id: 'q5-a', text: '1:1:1:1' },
          { id: 'q5-b', text: '3:1' },
          { id: 'q5-c', text: '9:3:3:1' },
          { id: 'q5-d', text: '1:2:1' },
        ],
        correctAnswerIds: ['q5-c'],
        explanation: 'A dihybrid cross between double heterozygotes produces the classic 9:3:3:1 phenotype ratio when genes assort independently.',
        difficulty: 'intermediate',
        points: 15,
      },
      {
        id: 'q6-mendel-basics',
        type: 'multiple_select',
        text: 'Select ALL reasons why Mendel chose pea plants for his experiments:',
        options: [
          { id: 'q6-a', text: 'Easy to cultivate' },
          { id: 'q6-b', text: 'Could be self-pollinated or cross-pollinated' },
          { id: 'q6-c', text: 'Had short generation time' },
          { id: 'q6-d', text: 'Required no mathematical analysis' },
          { id: 'q6-e', text: 'Showed distinct, contrasting traits' },
        ],
        correctAnswerIds: ['q6-a', 'q6-b', 'q6-c', 'q6-e'],
        explanation: 'Mendel chose peas because they were easy to grow, could be controlled for pollination, had short generations, and showed clear contrasting traits. Mathematical analysis was actually essential to his work, not avoided.',
        difficulty: 'intermediate',
        points: 20,
      },
      {
        id: 'q7-mendel-basics',
        type: 'fill_blank',
        text: 'Complete: The observable physical characteristics of an organism is called its _____, while its genetic makeup is called its _____.',
        options: [
          { id: 'q7-a', text: 'phenotype, genotype' },
          { id: 'q7-b', text: 'genotype, phenotype' },
          { id: 'q7-c', text: 'allele, gene' },
          { id: 'q7-d', text: 'dominant, recessive' },
        ],
        correctAnswerIds: ['q7-a'],
        explanation: 'Phenotype refers to observable traits (physical appearance, behavior), while genotype refers to the genetic makeup (alleles present).',
        difficulty: 'beginner',
        points: 10,
      },
      {
        id: 'q8-mendel-basics',
        type: 'multiple_choice',
        text: 'What is the probability of obtaining an offspring with genotype "aa" from a cross between two Aa parents?',
        options: [
          { id: 'q8-a', text: '1/8' },
          { id: 'q8-b', text: '1/4' },
          { id: 'q8-c', text: '1/2' },
          { id: 'q8-d', text: '3/4' },
        ],
        correctAnswerIds: ['q8-b'],
        explanation: 'From Aa × Aa: P(aa) = P(a from parent 1) × P(a from parent 2) = 1/2 × 1/2 = 1/4',
        difficulty: 'intermediate',
        points: 15,
      },
    ],
    timeLimitMinutes: 20,
    passingScore: 70,
    maxAttempts: 3,
    showCorrectAnswers: true,
    randomizeQuestions: true,
    xpReward: 100,
  },
];

// ============================================================================
// ACHIEVEMENTS
// ============================================================================

/**
 * Gamification achievements to motivate student engagement.
 * Various categories reward different types of learning behaviors.
 */
export const ACHIEVEMENTS: Achievement[] = [
  // Progress Achievements
  {
    id: 'ach-first-lesson',
    title: 'First Steps',
    description: 'Complete your first lesson',
    icon: 'flag-checkered',
    category: 'progress',
    xpReward: 50,
    rarity: 'common',
    criteria: { metric: 'lessons_completed', target: 1 },
    isSecret: false,
  },
  {
    id: 'ach-ten-lessons',
    title: 'Dedicated Learner',
    description: 'Complete 10 lessons',
    icon: 'book-open',
    category: 'progress',
    xpReward: 150,
    rarity: 'uncommon',
    criteria: { metric: 'lessons_completed', target: 10 },
    isSecret: false,
  },
  {
    id: 'ach-fifty-lessons',
    title: 'Knowledge Seeker',
    description: 'Complete 50 lessons',
    icon: 'graduation-cap',
    category: 'progress',
    xpReward: 500,
    rarity: 'rare',
    criteria: { metric: 'lessons_completed', target: 50 },
    isSecret: false,
  },
  {
    id: 'ach-all-mendelian',
    title: 'Mendel\'s Apprentice',
    description: 'Complete all Mendelian Genetics lessons',
    icon: 'dna',
    category: 'progress',
    xpReward: 300,
    rarity: 'rare',
    criteria: { metric: 'lessons_completed', target: 12, restriction: 'topic-mendelian' },
    isSecret: false,
  },

  // Mastery Achievements
  {
    id: 'ach-first-quiz',
    title: 'Quiz Taker',
    description: 'Pass your first quiz',
    icon: 'check-circle',
    category: 'mastery',
    xpReward: 75,
    rarity: 'common',
    criteria: { metric: 'quizzes_passed', target: 1 },
    isSecret: false,
  },
  {
    id: 'ach-perfect-score',
    title: 'Perfect Score',
    description: 'Score 100% on any quiz',
    icon: 'star',
    category: 'mastery',
    xpReward: 200,
    rarity: 'rare',
    criteria: { metric: 'perfect_scores', target: 1 },
    isSecret: false,
  },
  {
    id: 'ach-five-perfect',
    title: 'Perfectionist',
    description: 'Score 100% on 5 different quizzes',
    icon: 'trophy',
    category: 'mastery',
    xpReward: 750,
    rarity: 'epic',
    criteria: { metric: 'perfect_scores', target: 5 },
    isSecret: false,
  },
  {
    id: 'ach-quiz-master',
    title: 'Quiz Master',
    description: 'Pass 20 quizzes with 90% or higher',
    icon: 'award',
    category: 'mastery',
    xpReward: 1000,
    rarity: 'legendary',
    criteria: { metric: 'quizzes_passed', target: 20 },
    isSecret: false,
  },

  // Streak Achievements
  {
    id: 'ach-week-streak',
    title: 'Week Warrior',
    description: 'Study for 7 days in a row',
    icon: 'fire',
    category: 'streak',
    xpReward: 200,
    rarity: 'uncommon',
    criteria: { metric: 'streak_days', target: 7 },
    isSecret: false,
  },
  {
    id: 'ach-month-streak',
    title: 'Monthly Master',
    description: 'Study for 30 days in a row',
    icon: 'flame',
    category: 'streak',
    xpReward: 1000,
    rarity: 'epic',
    criteria: { metric: 'streak_days', target: 30 },
    isSecret: false,
  },
  {
    id: 'ach-semester-streak',
    title: 'Semester Champion',
    description: 'Study for 100 days in a row',
    icon: 'crown',
    category: 'streak',
    xpReward: 5000,
    rarity: 'legendary',
    criteria: { metric: 'streak_days', target: 100 },
    isSecret: false,
  },

  // Special Achievements
  {
    id: 'ach-night-owl',
    title: 'Night Owl',
    description: 'Complete a lesson after midnight',
    icon: 'moon',
    category: 'special',
    xpReward: 100,
    rarity: 'uncommon',
    criteria: { metric: 'lessons_completed', target: 1, timeframe: 1 },
    isSecret: true,
  },
  {
    id: 'ach-early-bird',
    title: 'Early Bird',
    description: 'Complete a lesson before 6 AM',
    icon: 'sun',
    category: 'special',
    xpReward: 100,
    rarity: 'uncommon',
    criteria: { metric: 'lessons_completed', target: 1, timeframe: 1 },
    isSecret: true,
  },
  {
    id: 'ach-speed-learner',
    title: 'Speed Learner',
    description: 'Complete 5 lessons in one day',
    icon: 'bolt',
    category: 'special',
    xpReward: 250,
    rarity: 'rare',
    criteria: { metric: 'lessons_completed', target: 5, timeframe: 1 },
    isSecret: false,
  },
  {
    id: 'ach-geneticist',
    title: 'Certified Geneticist',
    description: 'Complete all modules in the curriculum',
    icon: 'medal',
    category: 'special',
    xpReward: 10000,
    rarity: 'legendary',
    criteria: { metric: 'lessons_completed', target: 100 },
    isSecret: false,
  },
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Retrieves a topic by its ID.
 * @param topicId - The unique identifier of the topic
 * @returns The Topic object or undefined if not found
 */
export const getTopicById = (topicId: string): Topic | undefined => {
  return TOPICS.find(topic => topic.id === topicId);
};

/**
 * Retrieves all modules belonging to a specific topic.
 * @param topicId - The unique identifier of the topic
 * @returns Array of LearningModule objects
 */
export const getModulesByTopic = (topicId: string): LearningModule[] => {
  return MODULES.filter(module => module.topicId === topicId);
};

/**
 * Retrieves a module by its ID.
 * @param moduleId - The unique identifier of the module
 * @returns The LearningModule object or undefined if not found
 */
export const getModuleById = (moduleId: string): LearningModule | undefined => {
  return MODULES.find(module => module.id === moduleId);
};

/**
 * Retrieves all lessons belonging to a specific module.
 * @param moduleId - The unique identifier of the module
 * @returns Array of Lesson objects sorted by order
 */
export const getLessonsByModule = (moduleId: string): Lesson[] => {
  return LESSONS
    .filter(lesson => lesson.moduleId === moduleId)
    .sort((a, b) => a.order - b.order);
};

/**
 * Retrieves a lesson by its ID.
 * @param lessonId - The unique identifier of the lesson
 * @returns The Lesson object or undefined if not found
 */
export const getLessonById = (lessonId: string): Lesson | undefined => {
  return LESSONS.find(lesson => lesson.id === lessonId);
};

/**
 * Retrieves a quiz by its ID.
 * @param quizId - The unique identifier of the quiz
 * @returns The Quiz object or undefined if not found
 */
export const getQuizById = (quizId: string): Quiz | undefined => {
  return QUIZZES.find(quiz => quiz.id === quizId);
};

/**
 * Retrieves an achievement by its ID.
 * @param achievementId - The unique identifier of the achievement
 * @returns The Achievement object or undefined if not found
 */
export const getAchievementById = (achievementId: string): Achievement | undefined => {
  return ACHIEVEMENTS.find(achievement => achievement.id === achievementId);
};

/**
 * Calculates the total XP available in the curriculum.
 * @returns Total XP from all lessons, quizzes, and achievements
 */
export const getTotalAvailableXP = (): number => {
  const lessonXP = LESSONS.reduce((sum, lesson) => sum + lesson.xpReward, 0);
  const quizXP = QUIZZES.reduce((sum, quiz) => sum + quiz.xpReward, 0);
  const achievementXP = ACHIEVEMENTS.reduce((sum, ach) => sum + ach.xpReward, 0);
  return lessonXP + quizXP + achievementXP;
};
