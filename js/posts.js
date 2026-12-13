// Add new posts here. Use YYYY-MM-DD (or YYYY-MM when the day is unknown).
// Categories: research, trip, conference, personal. Undated posts appear last.
window.blogPosts = [
  {
    id: 'cia-counting', date: '2026-11', dateLabel: 'November 2026', category: 'research',
    title: 'Consistent Identity Association for Open-Vocabulary Counting in Videos',
    image: 'images/project/architecture_idtcount.png', alt: 'Video counting and identity association architecture', contain: true,
    summary: 'Our CIA work on consistent identity association for open-vocabulary video counting is available on arXiv. Explore the paper and project website.',
    text: 'Consistent Identity Association (CIA) studies how to maintain object identity when counting open-vocabulary targets in video. The preprint and project code are available below.',
    links: [{ label: 'Read on arXiv', url: 'https://arxiv.org/abs/2611.35140' }, { label: 'Project website', url: 'https://github.com/Joan947/CIA' }]
  },
  {
    id: 'idtcount-preprint', date: '2026-11', dateLabel: 'November 2026', category: 'research',
    title: 'IDTCount is Available on arXiv',
    image: 'images/project/architecture_idtcount.png', alt: 'IDTCount architecture diagram', contain: true,
    text: 'IDTCount: Counting Every Instance Once in Open Vocabulary Video Counting is available as an arXiv preprint. The work addresses repeated counts across video frames by tracking instance identities. Read the paper or explore the project code.',
    links: [{ label: 'Read on arXiv', url: 'https://arxiv.org/abs/2611.35164' }, { label: 'Project website', url: 'https://github.com/Joan947/IDTCount' }]
  },
  {
    summary: 'On August 31, 2026, I presented a lightning talk at the Mountain West AI & HPC Summit, sharing my research on object counting across modalities with the artificial intelligence and high-performance computing community.',
    id: 'mountain-west-ai-hpc', date: '2026-08-31', dateLabel: 'August 31, 2026', category: 'conference',
    title: 'Lightning Talk at the Mountain West AI & HPC Summit ⚡',
    image: 'images/gallery/Presentations%20and%20Talks/ai_lightning_tLK.PNG', alt: 'Joana presenting an AI lightning talk',
    text: 'On August 31, 2026, I presented a lightning talk at the Mountain West AI & HPC Summit, sharing my research with the artificial intelligence and high-performance computing community. It was an opportunity to bring my work in computer vision into a broader conversation about AI and computing.',
    link: 'https://uwy-my.sharepoint.com/:p:/g/personal/jowusu1_uwyo_edu/IQDiwO9DcIFTQb5ZuZfOkGeRAU5PAYrDlCo5WqYNz8P-D4c', linkLabel: 'View the slides'
  },
  {
    summary: 'Check out my survey, Object Counting Across Modalities. We review how counting methods have evolved, examine benchmarks and applications, and highlight open challenges in evaluating reliable counting systems across modalities.',
    id: 'object-counting-survey', date: '2026-08-24', dateLabel: 'August 24, 2026', category: 'research',
    title: 'Object Counting Across Modalities — Survey on arXiv 📚',
    image: 'images/project/counting_methods_timeline.jpg', alt: 'Timeline of object-counting methods, from density regression to multimodal reasoning', contain: true,
    text: 'Check out my survey, Object Counting Across Modalities: Taxonomies, Benchmarks, Applications, and Open Challenges. We review how counting methods have evolved, examine benchmarks and applications, and highlight open challenges in evaluating reliable counting systems across modalities.',
    link: 'https://arxiv.org/abs/2608.23845', linkLabel: 'Read the survey on arXiv'
  },
  {
    summary: 'From June 2–7, 2026, I attended CVPR in Denver, Colorado, and presented SAM3Count at the Women in Computer Vision (WiCV) Workshop while learning about recent trends in Computer Vision.',
    id: 'cvpr-2026', date: '2026-06-07', dateLabel: 'June 2–7, 2026', category: 'conference',
    title: 'Attended CVPR 2026 in Denver 📸',
    image: 'images/gallery/Conferences/cvpr_conference.jpg', alt: 'Joana with a fellow attendee beside the CVPR sign',
    text: 'From June 2–7, 2026, I attended CVPR in Denver, Colorado, and presented SAM3Count at the Women in Computer Vision (WiCV) Workshop. The work explores zero-shot open-vocabulary counting in images and videos, including challenging cases involving occlusion and fragmentation.',
    link: 'gallery.html#conferences', linkLabel: 'View CVPR photos'
  },
  {
    id: 'masters-to-phd', date: '2026-06', dateLabel: 'June 2026', category: 'personal',
    title: 'Master’s Graduation and the Start of My PhD Journey 🎓',
    image: 'images/gallery/Grad%20Pics/ms_grad.JPG', alt: 'Joana celebrating graduation in a cap and stole', position: 'center 30%',
    text: 'After graduating with my master’s degree in Computer Science, I began my PhD in June 2026. I am excited to build on my work in computer vision and deep learning and continue exploring research with real-world impact. This milestone marks the beginning of a new chapter in my research journey.',
    link: 'gallery.html#grad-pics', linkLabel: 'View graduation photos and videos'
  },
  {
    id: 'sam3count-wicv', date: null, dateLabel: 'CVPR 2026', category: 'research',
    title: 'Paper Accepted to WiCV at CVPR 2026 🎉',
    image: 'images/project/sam3count.png', alt: 'SAM3Count architecture diagram', contain: true,
    text: 'SAM3Count was accepted to the Women in Computer Vision (WiCV) Workshop at CVPR 2026 for an oral presentation. The work focuses on open-vocabulary counting in images and videos under challenging conditions such as occlusion, fragmentation, and identity switches.',
    link: 'https://openaccess.thecvf.com/content/CVPR2026W/WiCV/html/Owusu_SAM3Count_for_Zero-Shot_Open_Vocabulary_Counting_in_Images_and_Videos_CVPRW_2026_paper.html', linkLabel: 'Read the paper'
  }
];
