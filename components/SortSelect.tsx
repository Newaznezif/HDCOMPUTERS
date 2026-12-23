"use client";
export default function SortSelect({value}:{value:string}){
  return <label className="sort-field">Sort by<select name="sort" defaultValue={value} onChange={e=>e.currentTarget.form?.requestSubmit()} aria-describedby="sort-help">
    <option value="new">Newest</option><option value="name">Name</option><option value="price-low">Price low to high</option><option value="price-high">Price high to low</option>
  </select><span className="sort-help" id="sort-help">Updates on selection</span></label>;
}
