import ChartPlaceholder from '../../components/ChartPlaceholder';
import PageHeader from '../../components/PageHeader';

interface GenericPageProps {
  title: string;
  subtitle: string;
  placeholder: string;
}

/**
 * A generic placeholder page for routes that don't have
 * full content yet (Curriculum, Timetable, Exams, Finance,
 * Teachers, Parents, Messages).
 */
export default function GenericPage({ title, subtitle, placeholder }: GenericPageProps) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <ChartPlaceholder title={placeholder} />
    </>
  );
}
