---
title: A drone swarm that searches and follows
category: Projects
place: ARTPARK, IISc Bangalore
when: 2021 – 2022
date: 2022-05-01
image: /images/Africa1.png
image_alt: Drones over the simulated Africa environment in AirSim
summary: Simulating a swarm of UAVs that splits up an area, finds a target drone and keeps following it, built for disaster response.
redirect_from:
  - "/portfolio/94AirSim/"
---

Forest fires, floods and other disasters are becoming more frequent, and people often can't reach the affected area quickly. A swarm of UAVs could survey it, search for missing people or deliver relief on its own. That was the idea behind **Search and Monitor**.

All simulations ran in AirSim's "Africa" environment. *n* drones started on a rectangular boundary, and their job was to find a target drone parked inside it and follow it if it moved.

- **Splitting the area:** a Voronoi partition gave each drone its own region, and a minimum spanning tree generated its coverage path.
- **Seeing:** every drone had a forward-down camera running YOLOv3, which I trained from scratch to detect drones.
- **Offloading:** a gRPC program streamed video and telemetry (position, velocity) both ways between the drones and a server, so bigger detection models could run on the server and send results back to the swarm.
