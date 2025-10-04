import java from '../assets/How-java-code-Executes-removebg-preview.png'
import feature from '../assets/image.png'

const accordionData = [
  {
    "id": 1,
    "title": "What is Java?",
    "content": " Java is a high-level, class-based, object-oriented programming language designed to have as few implementation dependencies as possible. It is a general-purpose    programming language intended to let application developers 'write once, run anywhere' (WORA), meaning that compiled Java code can run on all platforms that supportJava without the need for recompilation.",
    "Image": java
  },
  {
    "id": 2,
    "title": "What are the main features of Java?",
    "content": "Java offers features like Object-Oriented Programming, Platform Independence, Security, Robustness, Portability, and Automatic Memory Management.",
    "Image": feature
  },
  {
    "id": 3,
    "title": "What is JVM, JRE, and JDK?",
    "content": "JVM (Java Virtual Machine) runs Java bytecode. JRE (Java Runtime Environment) provides libraries to run Java programs. JDK (Java Development Kit) includes tools to develop Java programs."
  },
  {
    "id": 4,
    "title": "What is Inheritance in Java?",
    "content": "Inheritance allows one class to inherit the properties and behavior of another class using the 'extends' keyword."
  },
  {
    "id": 5,
    "title": "What is Polymorphism in Java?",
    "content": "Polymorphism allows one interface to be used for different data types, achieved through method overloading and overriding."
  },
  {
    "id": 6,
    "title": "What is Encapsulation in Java?",
    "content": "Encapsulation means wrapping data (variables) and code (methods) into a single unit and restricting direct access using access modifiers like private, protected, and public."
  },
  {
    "id": 7,
    "title": "What is an Interface in Java?",
    "content": "An interface in Java is a blueprint of a class that contains abstract methods. It supports multiple inheritance and is implemented using the 'implements' keyword."
  },
  {
    "id": 8,
    "title": "What is the difference between == and equals()?",
    "content": "The '==' operator compares object references, while the equals() method compares the content or values of two objects."
  },
  {
    "id": 9,
    "title": "What is the use of 'final' keyword in Java?",
    "content": "The 'final' keyword is used to make a variable constant, prevent method overriding, and stop class inheritance."
  },
  {
    "id": 10,
    "title": "What is the Java Collections Framework?",
    "content": "The Java Collections Framework provides data structures like List, Set, and Map to store and manipulate data efficiently."
  }
]
export default accordionData;