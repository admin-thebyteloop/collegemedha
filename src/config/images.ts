// Photography generated with Higgsfield for the grelix design.
import planning from '../assets/images/g/svc-planning.jpg';
import admission from '../assets/images/g/svc-admission.jpg';
import scholarship from '../assets/images/g/svc-scholarship.jpg';
import counselling from '../assets/images/g/svc-counselling.jpg';
import exam from '../assets/images/g/svc-exam.jpg';
import specialised from '../assets/images/g/svc-specialised.jpg';

export const SERVICE_IMAGES: Record<string, { src: ImageMetadata; alt: string }> = {
  'academic-planning': { src: planning, alt: 'A student writing a study plan beside college brochures and a laptop' },
  'admission-assistance': { src: admission, alt: 'An admissions advisor checking a student’s certificates and application documents' },
  'scholarships-aid': { src: scholarship, alt: 'A father and daughter going through scholarship papers with a calculator at home' },
  'college-counselling': { src: counselling, alt: 'A teenage student talking through his options in a one-on-one counselling session' },
  'entrance-exam-support': { src: exam, alt: 'A student preparing for an entrance exam in a college library' },
  'specialised-needs': { src: specialised, alt: 'Three students walking and talking on a university campus' },
};
