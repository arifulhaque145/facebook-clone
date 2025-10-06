export default function AddPost() {
  return (
    <span className="block bg-base-100 shadow-sm rounded-xl w-full mt-4">
      <span className="block py-4 px-6">
        <span className="flex items-center gap-3">
          <span className="avatar">
            <img src="https://i.pravatar.cc/50" className="w-10 rounded-full" />
          </span>
          <input
            type="text"
            placeholder="What's on your mind?"
            className="flex-1 rounded-full bg-gray-200 outline-none px-3 py-2 cursor-pointer hover:bg-gray-300 text-md caret-transparent"
          />
        </span>
        <hr className="h-0.5 my-1 bg-gray-200 border-0" />
        <span className="flex justify-between items-center">
          <span className="flex-1 btn btn-ghost">
            <img
              className="w-6 h-6"
              src="https://static.xx.fbcdn.net/rsrc.php/v4/yr/r/c0dWho49-X3.png?_nc_eui2=AeF9w359Aph-OQMzNn13CzBxueRic5Ym8Wm55GJzlibxaQ8WWM_YiQuad60qhAb-m6F90VUAqzd8llUowTmjMWVC"
            />
            Live Video
          </span>
          <span className="flex-1 btn btn-ghost">
            <img
              className="w-6 h-6"
              src="https://static.xx.fbcdn.net/rsrc.php/v4/y7/r/Ivw7nhRtXyo.png?_nc_eui2=AeGVJtGf-FfbPQxEcfb2a8IHkBVQC4m7dx6QFVALibt3Hk7FBqvPLx9BVcD9sLl9o69lGth1ojXzgUFl6jt2-PkC"
            />
            Photo/Video
          </span>
          <span className="flex-1 btn btn-ghost">
            <img
              className="w-6 h-6"
              src="https://static.xx.fbcdn.net/rsrc.php/v4/yd/r/Y4mYLVOhTwq.png?_nc_eui2=AeEkguLM-IsKYfL8zQKAWfqnfPQ6N5_OUfV89Do3n85R9RU6eEbLndnlVsMQb2Wk6ThmQm-rnWbwkMLo79Bm2LzS"
            />
            Feeling
          </span>
        </span>
      </span>
    </span>
  );
}
