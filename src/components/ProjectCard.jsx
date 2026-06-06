<div className="flex gap-3 mt-4 flex-wrap">

  <button
    onClick={()=>{
      setSelectedProject(p.id);
      setShowTesterModal(true);
    }}
    className="
      px-4 py-2
      bg-blue-600
      rounded-xl
    "
  >
    Add Tester
  </button>

  <button
    onClick={()=>{
      setSelectedProject(p.id);
      setShowDevopsModal(true);
    }}
    className="
      px-4 py-2
      bg-purple-600
      rounded-xl
    "
  >
    Add DevOps
  </button>

  <button
    onClick={()=>{
      setSelectedProject(p.id);
      setShowLinkModal(true);
    }}
    className="
      px-4 py-2
      bg-green-600
      rounded-xl
    "
  >
    Add Deployment Link
  </button>

</div>