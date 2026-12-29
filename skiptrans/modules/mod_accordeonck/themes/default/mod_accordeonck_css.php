
/*--------------------------------------------
--	Default theme Menu Accordeon CK			--
--	This is a blank theme with annotations	--
--	you can fill it like you want			--
--	to put your own CSS						--
--------------------------------------------*/


/* main UL container */
ul# {
  list-style: none;
  padding: 0;
  margin: 0;
}

/* style for all links */
ul# li {
	background: none;
}

/* style for all anchors */
ul# li a {
	background: none;
}

/* style for all link descriptions */
ul# li a span.accordeonckdesc {
	display: block;
}

/*--------------------
--	Level 1			--
---------------------*/

/* first level (root) link */
ul# li.level1 {
   padding-bottom: 5px;
}

/* first level (root) link anchor */
ul# li.level1 > a {
   width: 100%;
   height: 25px;
   display: block;
   padding: 5px;
   font-size: 14px;
   color: #ffffff;
   line-height: 25px;
}

@media (max-width: 1010px) {
  ul# li.level1 > a {
    font-size: 12px;
  }
}

ul# li.level1 > a span.separator {
   font-size: 14px;
   color: #ffffff;
   line-height: 25px;
}

/* first level (root) link description */
ul# li.level1 > a span.accordeonckdesc {

}

/* CUSTOM BACKGROUNDS */
ul# li.item-101 a, ul# li.item-109 a {
  background: url(/templates/skiptrans_template/images/sidebar-menu1.jpg) no-repeat;
}

ul# li.item-115 a, ul# li.item-155 a {
  background: url(/templates/skiptrans_template/images/sidebar-menu2.jpg) no-repeat;
}

ul# li.item-117 a, ul# li.item-162 a {
  background: url(/templates/skiptrans_template/images/sidebar-menu3.jpg) no-repeat;
}

ul# li.item-119 a, ul# li.item-167 a {
  background: url(/templates/skiptrans_template/images/sidebar-menu4.jpg) no-repeat;
}

ul# li.item-121 a, ul# li.item-171 a {
  background: url(/templates/skiptrans_template/images/sidebar-menu5.jpg) no-repeat;
}

ul# li.item-122 a, ul# li.item-172 a {
  background: url(/templates/skiptrans_template/images/sidebar-menu6.jpg) no-repeat;
}

/*--------------------
--	Level 2			--
---------------------*/

/* second level link */
ul# li.level2 {
  list-style: none;
  padding: 5px 0 5px 5px;
  border-bottom: 1px solid #C7C7C7;
}

/* second level link anchor */
ul# li.level2 > a {
  background: none;
  color: #3B5687;

}

/* second level link description */
ul# li.level2 > a span.accordeonckdesc {

}

/*--------------------
--	Level 3 and more --
---------------------*/

/* third and deeper level link */
ul# li.level2 li {

}

/* third and deeper link anchor */
ul# li.level3 a {

}

/* third and deeper link description */
ul# li.level3 a span.accordeonckdesc {

}
