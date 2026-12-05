package com.example.parkingmanagement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.parkingmanagement.entity.ParkingSlot;
import com.example.parkingmanagement.service.ParkingSlotService;

@RestController
@RequestMapping("/api/parking-slots")
@CrossOrigin(origins = "*")
public class ParkingSlotController {

    @Autowired
    private ParkingSlotService service;

    @PostMapping
    public ParkingSlot create(@RequestBody ParkingSlot parkingSlot) {
        return service.save(parkingSlot);
    }

    @GetMapping
    public List<ParkingSlot> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public ParkingSlot getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PutMapping("/{id}")
    public ParkingSlot update(
            @PathVariable Long id,
            @RequestBody ParkingSlot parkingSlot) {
        return service.update(id, parkingSlot);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        service.delete(id);
        return "Parking slot deleted successfully";
    }
}