import logo from './logo.svg';
import './App.css';
import {Header} from "./MyComponents/Header.js";
import {Footer} from "./MyComponents/Footer";
import {Todos }from "./MyComponents/todos";
import {Todo} from "./MyComponents/todo";

function App() {
  return (
    <>
      <Header />
      <Todos />
      <Footer />
      <Todo />

    </>
  );
}

export default App;