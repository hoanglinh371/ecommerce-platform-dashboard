import { useParams } from 'react-router';

export default function CollectionDetail() {
  const { collectionId } = useParams();

  return (
    <div>
      <p>CollectionDetail works!</p>
    </div>
  );
}
