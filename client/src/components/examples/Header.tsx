import Header from '../Header';

export default function HeaderExample() {
  const handleThemeToggle = () => {
    console.log('Theme toggle triggered from Header');
  };

  return <Header onThemeToggle={handleThemeToggle} isDark={false} />;
}