package test.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class greetingRestController {
  @GetMapping("/saludo")
  public String sal(@RequestParam String caja) {
    return "hola " + caja;
  }
}
