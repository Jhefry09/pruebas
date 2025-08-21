package test.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class helloWorldRestController {
  @GetMapping({"/hola", "/adios", "/hl"})
  public String helloworld() {
    System.out.println("se ejecuto");
    return "hola mundo";
  }
}
