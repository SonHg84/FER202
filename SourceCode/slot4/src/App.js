import Footer from './components/Footer';
import Header from './components/Header';
import StudentList from './components/StudentList';
import students from './data/database';

function App() {
  return (
    <div className="App">
      <Header />

      <StudentList students={students} />

      <Footer />
    </div>
  );
}

export default App;
