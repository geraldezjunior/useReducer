import Content from "./Content";
import Form from "./Form";
import Header from "./Header";
import { UserContextProvider } from "./UserContext";

function App() {
  return (
    <UserContextProvider>
      {/* <Header />
      <Content /> */}
      <Form />
    </UserContextProvider>
  );
}

export default App;
