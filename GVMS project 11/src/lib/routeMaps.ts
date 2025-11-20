// Define route maps for different locations in GITAM Bengaluru campus
export const routeMaps = {
  'Engineering Block': {
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80',
    directions: [
      'Enter through Main Gate',
      'Take right at the Information Center',
      'Walk 200m towards Engineering Block',
      'Host location: 2nd Floor, Room 204'
    ],
    landmarks: ['Information Center', 'Central Library', 'Engineering Block']
  },
  'Management Block': {
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80',
    directions: [
      'Enter through Main Gate',
      'Take left at the Information Center',
      'Walk 150m towards Management Block',
      'Host location: 1st Floor, Room 103'
    ],
    landmarks: ['Information Center', 'Cafeteria', 'Management Block']
  },
  'Research Center': {
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80',
    directions: [
      'Enter through Main Gate',
      'Go straight for 300m',
      'Take right at the Science Complex',
      'Host location: Research Center, Ground Floor'
    ],
    landmarks: ['Science Complex', 'Research Labs', 'Conference Hall']
  }
};

export const getRouteMapByHost = (hostDepartment: string) => {
  // Map host departments to route maps
  const departmentMapping: { [key: string]: keyof typeof routeMaps } = {
    'Engineering': 'Engineering Block',
    'Management': 'Management Block',
    'Research': 'Research Center',
    // Default to Engineering Block if department not found
    'default': 'Engineering Block'
  };

  const location = departmentMapping[hostDepartment] || departmentMapping.default;
  return routeMaps[location];
};