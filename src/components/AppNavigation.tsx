import { Link } from 'react-router';

export const AppNavigation = () => {
  return (
    <ul className="bg-white shadow-md rounded-lg p-4">
      <li className="p-2 hover:bg-gray-200 rounded cursor-pointer">
        <Link to="/" className="block w-full">
          React Hook Form with list with infinite list
        </Link>
      </li>
    </ul>
  );
};
